#!/usr/bin/env bash
# Make an HTTP request THROUGH the Capzy proxy with curl.
#
# Setup:
#   export CAPZY_PROXY_USER="your_proxy_username"
#   export CAPZY_PROXY_PASS="your_proxy_password"
#   # optional: route through a specific country (2-letter ISO code)
#   export CAPZY_PROXY_COUNTRY="us"
#
# Run:
#   bash examples/curl/request.sh
set -euo pipefail

USER="${CAPZY_PROXY_USER:?set CAPZY_PROXY_USER to your proxy username}"
PASS="${CAPZY_PROXY_PASS:?set CAPZY_PROXY_PASS to your proxy password}"
HOST="proxy.capzy.ai"
PORT="823"

# Country targeting: append __cr.<country> to the username.
COUNTRY="${CAPZY_PROXY_COUNTRY:-}"
if [ -n "$COUNTRY" ]; then
  USER="${USER}__cr.${COUNTRY}"
fi

PROXY="http://${USER}:${PASS}@${HOST}:${PORT}"

# -x sets the proxy. This works for HTTPS targets too (curl uses CONNECT).
echo "Requesting https://ipinfo.io/json through the Capzy proxy..."
curl --silent --show-error --proxy "$PROXY" https://ipinfo.io/json
echo

# Tip: run it twice with no country pinned and you'll usually see a different
# exit IP each time — the pool rotates per request by default.
