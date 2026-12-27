use anyhow::Context;
use async_trait::async_trait;
use time::{format_description::BorrowedFormatItem, macros::format_description, OffsetDateTime};

const HTTP_DATE: &[BorrowedFormatItem<'_>] = format_description!(
    "[weekday repr:short], [day] [month repr:short] [year] [hour]:[minute]:[second] GMT"
);

fn http_date(at: OffsetDateTime) -> Result<String, time::error::Format> {
    at.to_offset(time::UtcOffset::UTC).format(HTTP_DATE)
}

/// Sends transactional email. The concrete provider (Azure Communication
/// Services, Resend, …) is chosen later; handlers depend only on this trait, so
/// swapping the implementation needs no handler changes.
#[async_trait]
pub trait EmailSender: Send + Sync {
    /// Send the membership verification link to an institutional address.
    async fn send_verification(&self, to: &str, link: &str) -> anyhow::Result<()>;

    /// Send a one-time sign-in (magic) link to an institutional address.
    async fn send_login_link(&self, to: &str, link: &str) -> anyhow::Result<()>;
}

/// Stub sender used until a real provider is wired: logs the link instead of
/// sending mail, so the whole join → verify flow is exercisable locally and in
/// dev. Replace with a concrete `AcsEmailSender` / Resend client later.
pub struct LogEmailSender;

#[async_trait]
impl EmailSender for LogEmailSender {
    async fn send_verification(&self, to: &str, link: &str) -> anyhow::Result<()> {
        tracing::info!(
            target: "email",
            to,
            link,
            "verification email (LogEmailSender — not actually sent)"
        );
        Ok(())
    }

    async fn send_login_link(&self, to: &str, link: &str) -> anyhow::Result<()> {
        tracing::info!(
            target: "email",
            to,
            link,
            "sign-in link email (LogEmailSender — not actually sent)"
        );
        Ok(())
    }
}

/// Entra scope for the Azure Communication Services data plane.
const ACS_TOKEN_SCOPE: &str = "https://communication.azure.com/.default";

/// GA api-version of the ACS Email send REST API.
const ACS_API_VERSION: &str = "2023-03-31";

/// Sends verification mail through Azure Communication Services Email.
///
/// Authenticates passwordless: the app's user-assigned managed identity
/// (`AZURE_CLIENT_ID`) mints an Entra bearer token for the ACS data plane — the
/// same identity used for Postgres, no access key or Key Vault secret. The
/// identity needs a role on the ACS resource (see infra); without it ACS returns
/// `403` and the send fails loudly.
pub struct AcsEmailSender {
    /// ACS data-plane origin, e.g. `https://portal-prod-acs.communication.azure.com`.
    endpoint: String,
    /// Verified sender, e.g. `DoNotReply@<guid>.azurecomm.net`.
    sender_address: String,
    http: reqwest::Client,
}

impl AcsEmailSender {
    pub fn new(endpoint: String, sender_address: String) -> anyhow::Result<Self> {
        let http = reqwest::Client::builder()
            .build()
            .context("building HTTP client for ACS")?;
        Ok(Self {
            endpoint: endpoint.trim_end_matches('/').to_string(),
            sender_address,
            http,
        })
    }

    /// Mint a short-lived ACS data-plane token via the managed identity. Fetched
    /// per send — the credential caches internally, and sends are infrequent.
    async fn access_token(&self) -> anyhow::Result<String> {
        use azure_core::credentials::TokenCredential;
        use azure_identity::{
            ManagedIdentityCredential, ManagedIdentityCredentialOptions, UserAssignedId,
        };

        let client_id = std::env::var("AZURE_CLIENT_ID").context("AZURE_CLIENT_ID must be set")?;
        let credential = ManagedIdentityCredential::new(Some(ManagedIdentityCredentialOptions {
            user_assigned_id: Some(UserAssignedId::ClientId(client_id)),
            ..Default::default()
        }))
        .map_err(|e| anyhow::anyhow!("building managed-identity credential: {e}"))?;

        let token = credential
            .get_token(&[ACS_TOKEN_SCOPE], None)
            .await
            .map_err(|e| anyhow::anyhow!("acquiring ACS access token: {e}"))?;

        Ok(token.token.secret().to_string())
    }

    /// POST one message to the ACS Email send API.
    async fn send(
        &self,
        to: &str,
        subject: &str,
        plain_text: &str,
        html: &str,
    ) -> anyhow::Result<()> {
        let token = self.access_token().await?;
        let url = format!(
            "{}/emails:send?api-version={}",
            self.endpoint, ACS_API_VERSION
        );

        let body = serde_json::json!({
            "senderAddress": self.sender_address,
            "recipients": { "to": [ { "address": to } ] },
            "content": {
                "subject": subject,
                "plainText": plain_text,
                "html": html,
            }
        });

        // Repeatability headers make a retried POST idempotent on ACS's side.
        let request_id = uuid::Uuid::new_v4().to_string();
        let first_sent = http_date(OffsetDateTime::now_utc())?;

        let resp = self
            .http
            .post(&url)
            .bearer_auth(token)
            .header("Repeatability-Request-ID", request_id)
            .header("Repeatability-First-Sent", first_sent)
            .json(&body)
            .send()
            .await
            .context("sending ACS email request")?;

        let status = resp.status();
        if !status.is_success() {
            let detail = resp.text().await.unwrap_or_default();
            anyhow::bail!("ACS email send failed ({status}): {detail}");
        }

        tracing::info!(target: "email", to, subject, "email accepted by ACS");
        Ok(())
    }
}

#[async_trait]
impl EmailSender for AcsEmailSender {
    async fn send_verification(&self, to: &str, link: &str) -> anyhow::Result<()> {
        let plain_text = format!(
            "Welcome to Vesper P4!\n\n\
             Confirm your membership by opening this link:\n{link}\n\n\
             The link expires after a while; if it has, just request a new one.\n\
             If you didn't sign up, you can ignore this email."
        );
        let html = format!(
            "<p>Welcome to Vesper P4!</p>\
             <p>Confirm your membership by clicking the link below:</p>\
             <p><a href=\"{link}\">Confirm my membership</a></p>\
             <p>The link expires after a while; if it has, just request a new one. \
             If you didn't sign up, you can ignore this email.</p>"
        );

        self.send(to, "Confirm your Vesper P4 membership", &plain_text, &html)
            .await
    }

    async fn send_login_link(&self, to: &str, link: &str) -> anyhow::Result<()> {
        let plain_text = format!(
            "Sign in to Vesper P4 by opening this link:\n{link}\n\n\
             The link expires in about 15 minutes and can only be used once.\n\
             If you didn't request this, you can ignore this email."
        );
        let html = format!(
            "<p>Sign in to Vesper P4 by clicking the link below:</p>\
             <p><a href=\"{link}\">Sign in to Vesper P4</a></p>\
             <p>The link expires in about 15 minutes and can only be used once. \
             If you didn't request this, you can ignore this email.</p>"
        );

        self.send(to, "Your VESPER P4 sign-in link", &plain_text, &html)
            .await
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use time::macros::datetime;

    #[test]
    fn http_date_is_imf_fixdate_in_gmt() {
        assert_eq!(
            http_date(datetime!(2026-03-01 21:04:05 -4)).unwrap(),
            "Mon, 02 Mar 2026 01:04:05 GMT"
        );
    }
}
