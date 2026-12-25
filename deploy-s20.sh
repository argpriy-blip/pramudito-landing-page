#!/bin/bash
# Deploy script untuk S20 Hosting Panel
# Run di S20 phone via SSH
# Deploys Pramudito as Python Flask app

set -e

echo "🚀 Starting S20 deployment (Python app)..."

# Configuration
PANEL_URL="http://127.0.0.1:8600"
ZIP_FILE="/tmp/pramudito-s20.zip"
SITE_SLUG="pramudito-id"
DOMAIN="pramudito.id"
RUNTIME="python"
ENTRYPOINT="app.py"

# Check ZIP exists
if [ ! -f "$ZIP_FILE" ]; then
  echo "❌ ZIP file not found: $ZIP_FILE"
  exit 1
fi

echo "✓ ZIP file found: $(ls -lh $ZIP_FILE | awk '{print $5}')"

# Delete old site (if exists)
echo "→ Deleting old site..."
curl -s -X POST "$PANEL_URL/api/sites/$SITE_SLUG/delete" \
  -H "Content-Type: application/json" || true

sleep 2

# Upload new ZIP as Python app
echo "→ Uploading new ZIP (Python runtime)..."
curl -s -F "file=@$ZIP_FILE" \
     -F "slug=$SITE_SLUG" \
     -F "runtime=$RUNTIME" \
     -F "entrypoint=$ENTRYPOINT" \
     "$PANEL_URL/api/sites/upload" > /dev/null

sleep 3

# Start site
echo "→ Starting site..."
curl -s -X POST "$PANEL_URL/api/sites/$SITE_SLUG/start" > /dev/null

sleep 2

# Online domain
echo "→ Online-kan domain..."
curl -s -X POST "$PANEL_URL/api/sites/$SITE_SLUG/online" > /dev/null

sleep 3

# Verify site is running
echo "→ Verifying deployment..."
MAX_RETRIES=5
RETRY_COUNT=0

while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
  if curl -s http://127.0.0.1:8710 > /dev/null 2>&1 || \
     curl -s http://127.0.0.1:8711 > /dev/null 2>&1 || \
     curl -s http://127.0.0.1:8715 > /dev/null 2>&1; then
    echo "   ✓ Site responding"
    break
  fi
  RETRY_COUNT=$((RETRY_COUNT + 1))
  if [ $RETRY_COUNT -lt $MAX_RETRIES ]; then
    echo "   Wait... (attempt $RETRY_COUNT/$MAX_RETRIES)"
    sleep 2
  fi
done

echo ""
echo "✅ Deployment complete!"
echo "   Site: $SITE_SLUG"
echo "   Domain: https://$DOMAIN"
echo "   Dashboard: https://$DOMAIN/admin/login"
echo "   Default user: pramudito"

