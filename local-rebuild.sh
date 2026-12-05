#!/bin/sh
# Rebuild this source checkout.
#
# Note: the desktop app runs its own release binary from
# ~/.happy/dist/version/<version>/happy-agent, not this build. Rebuilding here
# only refreshes packages/*/dist for CLI experiments, e.g.:
#   HAPPY_HOME_DIR=/data/home-migrated/face2wind/.happy \
#     /usr/bin/node /data/software/happy-agent/packages/happy-agent/dist/cli.js run
# Point a separate HAPPY_HOME_DIR at that experiment: a daemon of another
# version will otherwise rewrite the data the desktop app reads.
set -eu
cd "$(dirname "$0")"
export PATH="/data/home-migrated/face2wind/.npm/bin:$PATH"
pnpm build
