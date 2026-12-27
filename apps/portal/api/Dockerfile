# syntax=docker/dockerfile:1

# Keep the builder and runtime on the same Debian release: a builder with a newer
# glibc than the distroless runtime produces a binary that won't start
# ("GLIBC_x.yz not found").
FROM rust:1.94-slim-trixie@sha256:cf09adf8c3ebaba10779e5c23ff7fe4df4cccdab8a91f199b0c142c53fef3e1a AS builder
WORKDIR /app

COPY Cargo.toml Cargo.lock ./
COPY src ./src
COPY migrations ./migrations

# Build with cached registry + target; copy the binary out of the cache mount
# so it survives into the final stage.
RUN --mount=type=cache,target=/usr/local/cargo/registry \
    --mount=type=cache,target=/app/target \
    cargo build --release --locked --bin portal-api \
    && cp /app/target/release/portal-api /usr/local/bin/portal-api

FROM gcr.io/distroless/cc-debian13:nonroot@sha256:147226966a55b5d45e282d5c504872f2b0abcc2ef2a3a7eba44f8e175f872bdd AS runtime
COPY --from=builder /usr/local/bin/portal-api /usr/local/bin/portal-api
EXPOSE 8080
ENTRYPOINT ["/usr/local/bin/portal-api"]
