#!/bin/bash
# Deploy script untuk S20 Hosting Panel
# Run di S20 phone via SSH

set -e

echo "🚀 Starting S20 deployment..."

# Configuration
PANEL_URL="http://127.0.0.1:8600"
ZIP_FILE="/tmp/pramudito-s20.zip"
SITE_SLUG="pramudito-id"
DOMAIN="pramudito.id"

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

# Upload new ZIP
echo "→ Uploading new ZIP..."
curl -s -F "file=@$ZIP_FILE" \
     -F "slug=$SITE_SLUG" \
     -F "runtime=static" \
     "$PANEL_URL/api/sites/upload" > /dev/null

sleep 3

# Start site
echo "→ Starting site..."
curl -s -X POST "$PANEL_URL/api/sites/$SITE_SLUG/start" > /dev/null

sleep 2

# Online domain
echo "→ Online-kan domain..."
curl -s -X POST "$PANEL_URL/api/sites/$SITE_SLUG/online" > /dev/null

sleep 2

# Verify
echo "→ Verifying deployment..."
STATUS=$(curl -s "$PANEL_URL/api/health" | grep -o '"status":"[^"]*"' | head -1)
echo "   Panel status: $STATUS"

echo ""
echo "✅ Deployment complete!"
echo "   Site: $SITE_SLUG"
echo "   Domain: https://$DOMAIN"
echo "   Local: http://127.0.0.1:8715"

