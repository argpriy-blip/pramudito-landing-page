import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSS = (ROOT / "styles.css").read_text(encoding="utf-8")
CSS_NO_COMMENTS = re.sub(r"/\*.*?\*/", "", CSS, flags=re.S)
MAIN_JS = (ROOT / "main.js").read_text(encoding="utf-8")
SITE_DATA = (ROOT / "site-data.js").read_text(encoding="utf-8")
README = (ROOT / "README.md").read_text(encoding="utf-8")
SUMMARY = (ROOT / "UI_UX_SUMMARY.md").read_text(encoding="utf-8")
PAGES = ("index", "tentang", "fokus", "proyek", "kontak")


class LandingVisualRegressionTests(unittest.TestCase):
    def test_root_font_size_is_safe_on_mobile(self):
        self.assertNotRegex(CSS_NO_COMMENTS, r"font-size\s*:\s*15rem")
        html_blocks = re.findall(
            r"(?:^|[}\s])html\s*\{([^{}]*)\}", CSS_NO_COMMENTS
        )
        self.assertTrue(html_blocks)
        font_sizes = []
        for block in html_blocks:
            font_sizes.extend(
                value.strip()
                for value in re.findall(r"font-size\s*:\s*([^;]+)", block)
            )
        self.assertEqual(font_sizes, ["16px"])

    def test_body_uses_valid_font_properties(self):
        match = re.search(r"(?:^|[}\s])body\s*\{([^{}]*)\}", CSS_NO_COMMENTS)
        self.assertIsNotNone(match)
        body = match.group(1)
        self.assertNotRegex(body, r"(^|;)\s*font\s*:")
        self.assertNotIn("font: var(--font-body)", CSS)
        self.assertIn("font-family: var(--font-body)", body)
        self.assertIn("font-size: 1rem", body)
        self.assertIn("line-height: 1.6", body)
        self.assertIn("background: var(--paper)", body)
        self.assertIn("color: var(--ink)", body)

    def test_single_light_system_without_conflicting_theme_declarations(self):
        self.assertEqual(len(re.findall(r":root\s*\{", CSS_NO_COMMENTS)), 1)
        self.assertNotIn("--design", CSS)
        self.assertNotIn("prefers-color-scheme", CSS)
        self.assertNotIn("--card-shadow", CSS)
        self.assertEqual(len(re.findall(r"--ink\s*:", CSS_NO_COMMENTS)), 1)
        self.assertNotIn("--border-width: 1px 2px", CSS)
        self.assertIn("--paper: #f2f1ee", CSS)

    def test_css_is_balanced_and_removes_stale_or_invalid_rules(self):
        depth = 0
        for character in CSS_NO_COMMENTS:
            if character == "{":
                depth += 1
            elif character == "}":
                depth -= 1
                self.assertGreaterEqual(depth, 0)
        self.assertEqual(depth, 0)
        stale_selectors = (
            ".site-header .logo",
            "nav.main-nav",
            ".hero .headline",
            ".card--project",
            ".focus-area",
            ".projects-grid",
            ".contact-section .whatsapp-url",
            "border-bottom: none; }",
        )
        for selector in stale_selectors:
            self.assertNotIn(selector, CSS)

    def test_overflow_guards_are_present(self):
        self.assertIn("min-width: 0", CSS)
        self.assertIn("minmax(0, 1fr)", CSS)
        self.assertIn("minmax(min(100%,", CSS)
        self.assertIn("overflow-wrap: anywhere", CSS)
        self.assertIn("max-width: 100%", CSS)
        fixed_large_widths = re.findall(
            r"(?<!max-)width\s*:\s*(\d+(?:\.\d+)?)rem", CSS_NO_COMMENTS
        )
        self.assertTrue(
            all(float(value) <= 20 for value in fixed_large_widths),
            fixed_large_widths,
        )
        self.assertNotIn("100vw", CSS)
        project_art = re.search(r"\.project-art\s*\{([^{}]*)\}", CSS_NO_COMMENTS)
        self.assertIsNotNone(project_art)
        self.assertNotIn("min-height", project_art.group(1))
        feature_art = re.search(
            r"\.feature \.project-art\s*\{([^{}]*)\}", CSS_NO_COMMENTS
        )
        self.assertIsNotNone(feature_art)
        self.assertNotIn("min-height", feature_art.group(1))

    def test_navigation_semantics_and_breakpoints_match_main_js(self):
        for token in (
            "nav-toggle",
            'aria-controls="site-nav"',
            'aria-expanded="false"',
            'id="site-nav"',
            'data-open="false"',
            "site-nav__link",
            'aria-current="page"',
            "site-nav__cta",
        ):
            self.assertIn(token, MAIN_JS)
        for selector in (
            ".nav-toggle",
            ".site-nav__link",
            ".site-nav__link.is-active",
            '.site-nav[data-open="true"]',
            ".site-nav__cta",
        ):
            self.assertIn(selector, CSS)
        self.assertRegex(MAIN_JS, r"min-width:\s*861px")
        self.assertRegex(CSS, r"@media\s*\(max-width:\s*860px\)")

    def test_hero_semantics_and_styles_target_rendered_dom(self):
        for token in (
            'aria-labelledby="hero-title"',
            'id="hero-title"',
            'class="hero shell"',
            'class="hero__copy"',
            'class="hero__figure"',
            'class="hero__media"',
            "hero__secondary-link",
            "btn(p.hero.primary.label, p.hero.primary.href, 'dark')",
            "p.hero.image",
        ):
            self.assertIn(token, MAIN_JS)
        for selector in (
            ".hero",
            ".hero__copy",
            ".hero .display",
            ".hero__actions",
            ".hero__figure",
            ".hero__media",
            ".hero__caption",
            ".btn--dark",
        ):
            self.assertIn(selector, CSS)

    def test_shell_pages_keep_routes_labels_and_accessible_structure(self):
        for page in PAGES:
            html = (ROOT / f"{page}.html").read_text(encoding="utf-8")
            self.assertIn(f'data-page="{page}"', html)
            self.assertIn(
                'name="viewport" content="width=device-width, initial-scale=1"',
                html,
            )
            self.assertIn('href="#main"', html)
            self.assertIn('<main id="main" tabindex="-1">', html)
            self.assertIn('id="preview-banner"', html)
            self.assertIn('id="site-header"', html)
            self.assertIn('id="site-footer"', html)
            self.assertIn('content="#f2f1ee"', html)
            self.assertIn('href="styles.css"', html)
            self.assertNotIn("dashboard", html.lower())
        for route in ("index.html", "tentang.html", "fokus.html", "proyek.html", "kontak.html"):
            self.assertIn(f"href: '{route}'", SITE_DATA)
        self.assertIn("label: 'Pratinjau situs'", SITE_DATA)
        self.assertIn("short: 'Pratinjau'", SITE_DATA)
        self.assertIn("data.preview.short", MAIN_JS)
        self.assertIn("data.preview.label", MAIN_JS)
        self.assertIn("tag(data.preview.short, 'preview')", MAIN_JS)
        self.assertIn(".tag--preview", CSS)

    def test_reference_copy_never_leaks_into_production_files(self):
        banned = (
            "wardiere",
            "lorem ipsum",
            "+123-456-7890",
            "hello@reallygreatsite.com",
            "123 anywhere st",
        )
        files = [
            "styles.css",
            "main.js",
            "site-data.js",
            "README.md",
            "UI_UX_SUMMARY.md",
            *(f"{page}.html" for page in PAGES),
            "dashboard.html",
            "dashboard.css",
            "dashboard.js",
        ]
        for relative in files:
            text = (ROOT / relative).read_text(encoding="utf-8").lower()
            for phrase in banned:
                self.assertNotIn(phrase, text, relative)

    def test_dashboard_stays_separate_from_public_pages(self):
        self.assertNotIn("dashboard", MAIN_JS.lower())
        self.assertNotIn("dashboard", CSS.lower())
        self.assertNotIn("dashboard.html", MAIN_JS)
        dashboard_html = (ROOT / "dashboard.html").read_text(encoding="utf-8")
        dashboard_js = (ROOT / "dashboard.js").read_text(encoding="utf-8")
        self.assertIn('src="dashboard.js"', dashboard_html)
        self.assertIn('href="dashboard.css"', dashboard_html)
        self.assertIn("pramudito-site-overrides-v1", dashboard_js)
        self.assertIn("localStorage", dashboard_js)

    def test_accessibility_hooks_exist(self):
        for token in (
            ":focus-visible",
            ".skip-link:focus",
            ".sr-only",
            "@media (prefers-reduced-motion: reduce)",
            "scroll-behavior: auto",
            "transition-duration: 0s !important",
        ):
            self.assertIn(token, CSS)

    def test_docs_describe_actual_localstorage_dashboard(self):
        self.assertIn("localStorage", README)
        self.assertIn("pramudito-site-overrides-v1", README)
        self.assertIn("Ekspor cadangan", README)
        self.assertIn("dashboard.html", README)
        self.assertNotIn("belum ada dashboard", README.lower())
        self.assertIn("tidak ditautkan", README.lower())
        self.assertNotIn("--design:", SUMMARY)
        self.assertNotIn("TPILHAN", SUMMARY)
        self.assertNotIn("CARA MEMILIH DESAIN", SUMMARY)
        self.assertIn("16px", SUMMARY)
        self.assertIn("localStorage", SUMMARY)
        self.assertIn("satu sistem", SUMMARY.lower())


if __name__ == "__main__":
    unittest.main(verbosity=2)
