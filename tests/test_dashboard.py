import unittest
from urllib.request import urlopen

BASE = "http://127.0.0.1:4173"
OVERRIDES_KEY = "pramudito-site-overrides-v1"


class DashboardContractTests(unittest.TestCase):
    def fetch(self, path):
        with urlopen(BASE + path, timeout=3) as response:
            return response.status, response.read().decode("utf-8")

    def test_dashboard_page_is_served_and_loads_editor(self):
        status, html = self.fetch("/dashboard.html")
        self.assertEqual(status, 200)
        self.assertIn('data-dashboard-root', html)
        self.assertIn('src="dashboard.js"', html)

    def test_dashboard_can_edit_text_and_upload_images(self):
        _, html = self.fetch("/dashboard.html")
        _, script = self.fetch("/dashboard.js")
        self.assertIn('id="page-picker"', html)
        self.assertIn('type="file"', html)
        self.assertIn('accept="image/', script)
        self.assertIn("localStorage", script)
        self.assertIn(OVERRIDES_KEY, script)
        self.assertIn("Simpan perubahan", html)
        self.assertIn("Ekspor cadangan", html)

    def test_project_asset_preview_saves_draft_and_opens_project_cards(self):
        _, script = self.fetch("/dashboard.js")
        self.assertIn("data-preview-asset", script)
        self.assertIn("proyek.html#proyek-grid-title", script)
        self.assertIn("if (hasUnsavedChanges && !saveChanges())", script)

    def test_jpg_upload_has_decode_fallback_and_visible_card_error(self):
        _, script = self.fetch("/dashboard.js")
        self.assertIn("image/jpg", script)
        self.assertIn("file.name", script)
        self.assertIn("image.decode()", script)
        self.assertIn("asset-card__status", script)

    def test_large_images_are_resized_and_compressed_automatically(self):
        _, script = self.fetch("/dashboard.js")
        self.assertIn("MAX_UPLOAD_BYTES = 50 * 1024 * 1024", script)
        self.assertIn("MAX_OUTPUT_DATA_URL_LENGTH = 520000", script)
        self.assertIn("dimensionPass < 8", script)
        self.assertNotIn("12 * 1024 * 1024", script)

    def test_landing_pages_load_local_overrides(self):
        _, script = self.fetch("/main.js")
        _, data = self.fetch("/site-data.js")
        self.assertIn(OVERRIDES_KEY, script)
        self.assertIn("assets:", data)
        for page in ("index", "tentang", "fokus", "proyek", "kontak"):
            _, html = self.fetch(f"/{page}.html")
            self.assertIn(f'data-page="{page}"', html)


if __name__ == "__main__":
    unittest.main(verbosity=2)
