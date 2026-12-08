# Bundled fonts

The site bundles variable Inter and Noto Serif WOFF2 subsets for Latin, Latin Extended, Cyrillic, and Cyrillic Extended. The Cyrillic Extended subsets cover the additional Kazakh letters used by the interface. `typography-fonts.css` maps the subsets by Unicode range and uses `font-display: swap`; unused subsets are not requested by the browser.

The binaries were retrieved from the official Google Fonts CSS2 API on 8 December 2026 using the variable 400–700 range. The exact binary hashes are recorded below. The matching SIL Open Font License 1.1 texts are included in this directory; keep them when redistributing the font files.

- [Inter source and license](https://github.com/google/fonts/tree/main/ofl/inter)
- [Noto Serif source and license](https://github.com/google/fonts/tree/main/ofl/notoserif)
- [Google Fonts CSS2 API](https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Noto+Serif:wght@400..700&display=swap)

| File | SHA-256 |
|---|---|
| `inter-cyrillic-ext.woff2` | `CA157063339AC4AD418F214F3ABFED119B0798AB4D377386CE5C9E5A7A435EBD` |
| `inter-cyrillic.woff2` | `71D5EE93CC1E9F1D520A3A8B66456DE18C7879D8DF09D57FCD2EAFF75FEF0075` |
| `inter-latin-ext.woff2` | `34B9C504CAB7A73E37B746343A449132E56CF7B5481AF2CB81DC74DCFF25C956` |
| `inter-latin.woff2` | `3100E775E8616CD2611BEECFA23A4263D7037586789B43F035236A2E6FBD4C62` |
| `notoserif-cyrillic-ext.woff2` | `7C7AFB20D33E30EC38245187464419281115615DB288F294414F49802396B612` |
| `notoserif-cyrillic.woff2` | `54E3BD0C4A002B0F76BF9C758507FE9BB170F9E364EA4ECC85FC8B22819BCA7E` |
| `notoserif-latin-ext.woff2` | `2654F8D1261A420FC81628122BEE9D494B493227E3D7D9BAA4238360B92B11D3` |
| `notoserif-latin.woff2` | `46281456234014CEB2A79BFF447245DE0F76B8D803BE0738972ED374C3206C5B` |

The public service worker precaches the eight WOFF2 files and `typography-fonts.css` for offline reading. The administrator page loads the same local font stylesheet but remains network-only, like other authenticated pages.
