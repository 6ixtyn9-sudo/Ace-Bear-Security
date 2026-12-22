# Ace Bear Security — Lacoste-Style Bear Mark

Minimal, single-colour side-profile walking bear emblem with a grizzly shoulder hump, rounded ear, blunt snout and four clean legs on a shared baseline — traced and smoothed from your walking bear sketch (`image-2.png`) in a Lacoste-style badge language (smooth silhouette, generous negative space, no fussy detail).

Everything in this folder is production-ready vector (`.svg`), transparent `.png`, and real digitized machine embroidery (`.dst` and `.pes`).

## The 4 bear marks

| Mark | Files | Look & best use |
|------|-------|-----------------|
| **Pure solid silhouette** | `svg/bear-solid.svg` | Cleanest pure Lacoste-style shape. No cutouts at all — works even at tiny sizes. |
| **Solid + eye cutout** | `svg/bear-solid-eye.svg` | **Recommended main mark.** Solid silhouette with a small negative-space eye that lets the garment colour show through. |
| **Continuous outline** | `svg/bear-outline.svg` | One continuous ~3 mm satin-stitch loop (~3.0 mm wide ribbon) echoing your line sketch — hollow inside. |
| **Outline + solid eye** | `svg/bear-outline-eye.svg` | Same continuous outline plus a small solid satin eye dot inside. |

Also included:

- **Wordmark lockups** (bear with `ACE BEAR` / `SECURITY` in Barlow Condensed ExtraBold, converted to outlines so **no fonts are required** to open or print them):
  - `svg/lockup-stacked.svg` (bear above stacked `ACE BEAR` / `SECURITY`)
  - `svg/lockup-horizontal.svg` (bear on the left, `ACE BEAR` / `SECURITY` on the right)
- **White versions** for dark garments (`svg/white/` and `png/white/`) — all white (`#FFFFFF`) on a transparent background so the fabric shows through cutouts and inside outlines.
- **Master colour** for `svg/*.svg` and `png/*.png` is deep grizzly espresso `#2B1B12`. To change colour, edit the `fill="#2B1B12"` attribute in any SVG or recolour it in your vector/design tool.

## Embroidery files (`.dst` and `.pes`) — all 1 thread colour, 0 colour changes

Verified by reading the exported `.dst` files back in:

| File (`embroidery/…`) | Stitched size | Stitches | Trims | Notes |
|---|---|---|---|---|
| `bear-solid-95mm` (`.dst` / `.pes`) | 95.4 × 52.0 mm | ~5,146 | 10 | Tatami fill with +0.2 mm pull compensation per side (95.0 mm motif body). |
| `bear-solid-eye-95mm` (`.dst` / `.pes`) | 95.4 × 52.0 mm | ~5,142 | 11 | Eye cutout (~3.6 × 2.2 mm) is left unstitched so fabric shows through. |
| `bear-outline-95mm` (`.dst` / `.pes`) | 95.0 × 53.1 mm | ~1,590 | **0** | One continuous ~3.0 mm satin loop. Fastest and lightest to stitch. |
| `bear-outline-eye-95mm` (`.dst` / `.pes`) | 95.0 × 53.1 mm | ~1,607 | **1** | Satin outline plus small solid eye dot. |
| `bear-solid-60mm` (`.dst` / `.pes`) | 60.4 × 33.0 mm | ~2,208 | 6 | **Small left-chest badge size** (Lacoste-like small chest logo). No cutouts so it holds up at 60 mm. |
| `lockup-stacked-95mm` (`.dst` / `.pes`) | 95.4 × 84.7 mm | ~6,922 | 26 | Bear + `ACE BEAR` / `SECURITY` stitched together in one colour. |

Format choice:

- `.dst` — universal industrial format (Tajima, Barudan, Brother commercial, Ricoma, etc.).
- `.pes` — Brother / Babylock home & embroidery machines (includes a dark-brown thread colour hint).

## Practical embroidery notes

- **Leg spacing:** negative-space gaps between legs are ≥ **6.5 mm** at 95 mm motif size, so satin/tatami stitches on neighbouring legs will not bridge.
- **Stabilizer & topping:** on piqué knit polos, hoop with a medium cut-away (or no-show mesh) backing and a light water-soluble topping so thread does not sink into the knit texture. The stitch previews show how this looks on piqué fabric.
- **Small chest logos:** use `bear-solid-60mm` for Lacoste-sized chest badges. Use the 95 mm versions for larger badges, backs, caps (scaled on backing patches), jackets, etc.
- **Resizing:** avoid shrinking the `solid-eye` design much below ~85 mm width (or resize in your embroidery software with stitch recalculation) so the eye cutout does not stitch shut. For clean custom sizes, import the corresponding `.svg` into your digitizing software (Wilcom/Hatch, Pulse, Embrilliance, Ink/Stitch) — paths are smooth cubic Béziers with a single fill colour.
- **Suggested thread palette:**
  - Deep grizzly espresso `#2B1B12` on cream, white, camel or heather polos
  - Warm cream `#F2E9DA` on black, navy or charcoal polos
  - Grizzly gold/caramel `#D2A062` on black or deep navy polos

## Folder structure

```text
logo/
├── README.md                 (this file)
├── FONT-LICENSE-OFL.txt       (Barlow Condensed font licence — SIL Open Font License)
├── svg/                      (master 1-colour vector SVGs, 95 mm motif width at 100%)
│   └── white/                (all-white versions for dark garments)
├── png/                      (2400 px transparent PNG renders of master SVGs)
│   └── white/                (2400 px transparent white-on-alpha PNGs)
├── embroidery/               (digitized .dst and .pes files — 1 thread colour)
└── previews/                 (presentation boards & stitch mockups)
    ├── bear-marks-sheet.png
    ├── lockups-sheet.png
    └── polo-stitch-mockups.png
```

---

## ACE POWER lockups (v2 — fatter, fancier)

The wordmark above (Barlow Condensed) was deliberately replaced for brand use: **ACE is now set in Archivo Black, stretched wide and given a slight forward shear**, with `SECURITY` tracked edge-to-edge beneath a gold power bar. Minimalist, heavy, and instantly recognisable — the power signal. Full set in [`power/`](power/README.md):

- `power/svg/ace-power-stacked.svg` — bear over fat `ACE BEAR`, gold-bar version: `ace-power-stacked-gold.svg`
- `power/svg/ace-power-horizontal.svg` — bear left, fat `ACE BEAR` right
- `power/svg/ace-signal.svg` — huge lone `ACE` over `BEAR SECURITY` (brandmark for signage/web)
- White (dark-garment) versions in `power/svg/white/`, PNGs in `power/png/` (+ `white/`), board in `power/previews/ace-power-concepts.png`

Mono files are single-colour for embroidery/print; `-gold` files add the `#C9A227` power bar (print/web). All lettering is outlined paths — no fonts needed to open them.
