#!/usr/bin/env bash
# Keeps one tracking issue per scan and fails only when something new appears.
#
# usage: track-advisories.sh <title> <ids-file> <summary-file>
#   ids-file      one advisory id per line, empty when the scan is clean
#   summary-file  markdown shown in the issue
# env: GH_TOKEN, GH_REPO, RUN_URL
#
# New ids: open or comment on the issue and exit 1, which notifies once.
# Known ids only: refresh the issue body silently and exit 0.
# No ids: close the issue and exit 0.
set -euo pipefail

title="$1"
ids_file="$2"
summary_file="$3"

ids="$(sort -u "$ids_file" | sed '/^$/d')"

# Only trust issues opened by the workflow token: anyone can open an issue with
# this title on a public repo and pre-list ids to silence the scan.
issue="$(gh issue list --state open --limit 200 --json number,title,body,author \
  | jq --arg title "$title" \
    '[.[] | select(.title == $title and .author.is_bot and (.author.login | test("github-actions")))][0] // empty')"
number="$(jq -r '.number // empty' <<<"$issue")"

if [ -z "$ids" ]; then
  echo "No advisories."
  if [ -n "$number" ]; then
    gh issue close "$number" --comment "The scan is clean again: $RUN_URL"
  fi
  exit 0
fi

marker="<!-- tracked: $(tr '\n' ' ' <<<"$ids")-->"
body="$(cat "$summary_file")

Last run: $RUN_URL

This issue updates in place, gets a comment only when a new advisory appears, and closes itself when the scan is clean. See \`docs/maintaining.md\` for triage.

$marker"

if [ -z "$number" ]; then
  gh issue create --title "$title" --body "$body"
  echo "::error::New advisories: $(tr '\n' ' ' <<<"$ids")"
  exit 1
fi

known="$(jq -r '.body' <<<"$issue" | sed -n 's/^<!-- tracked: \(.*\)-->\r\{0,1\}$/\1/p' | tr ' ' '\n' | sed '/^$/d' | sort -u)"
new="$(comm -23 <(printf '%s\n' "$ids") <(printf '%s\n' "$known"))"

gh issue edit "$number" --body "$body"

if [ -n "$new" ]; then
  gh issue comment "$number" --body "New since the last run:

- ${new//$'\n'/$'\n'- }

$RUN_URL"
  echo "::error::New advisories: $(tr '\n' ' ' <<<"$new")"
  exit 1
fi

echo "::warning::Known advisories still open, tracked in issue #$number"
