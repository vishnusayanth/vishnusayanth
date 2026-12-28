#!/bin/sh
set -eu

PORT="${PORT:-3000}"
API_BASE_URL="${API_BASE_URL:-http://localhost:8000/hobby}"

# Strip trailing slash so nginx proxy_pass ${API_BASE_URL}/ stays canonical
API_BASE_URL="${API_BASE_URL%/}"

# Normalize cluster-internal https://*.svc.cluster.local(:443) to http://
case "$API_BASE_URL" in
  https://*.svc.cluster.local|https://*.svc.cluster.local/*|https://*.svc.cluster.local:443|https://*.svc.cluster.local:443/*)
    API_BASE_URL="http://${API_BASE_URL#https://}"
    API_BASE_URL="$(printf '%s' "$API_BASE_URL" | sed 's/\.svc\.cluster\.local:443/.svc.cluster.local/')"
    ;;
esac

export PORT API_BASE_URL

envsubst '${PORT} ${API_BASE_URL}' \
  < /etc/nginx/nginx.conf.template \
  > /etc/nginx/nginx.conf

exec nginx -g "daemon off;"
