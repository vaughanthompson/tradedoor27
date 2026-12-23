# TradeDoor HTML class reference

[Banner copy](#banner-copy) · [Image sizes](#banner-and-teaser-image-sizes) · [Two-layer banners](#two-layer-banners) · [Three-layer banners](#three-layer-banners) · [Two-layer teasers](#two-layer-teasers) · [Layout](#layout) · [Typography](#typography) · [Backgrounds](#backgrounds) · [Visibility](#visibility) · [Buttons and forms](#buttons-and-forms) · [Navigation](#navigation) · [Sliders](#sliders)

Use the class names as written, without a leading dot. Load the shared stylesheet on each page. For themes and images with `data-light` and `data-dark`, put these lines in the document head. Dark is the default unless the visitor has a saved preference.

```html
<script src="/js/theme.js"></script>
<link rel="stylesheet" href="/css/styles.css">
```

## Banner copy

Start with `banner bg-host` on the link and `banner-copy` on its direct child. Add **at most one modifier from each group** to that child. Width is relative to the space inside the banner padding.

| Group | Classes and effects |
| --- | --- |
| Width | `banner-copy--narrow` 50% · `banner-copy--medium` 70% · `banner-copy--wide` 100% |
| Horizontal position and text alignment | `banner-copy--left` · `banner-copy--center` · `banner-copy--right` |
| Vertical position | `banner-copy--top` · `banner-copy--middle` · `banner-copy--bottom` |

Without modifiers, the copy fills the available width. A hero centres it vertically, while a teaser places it at the bottom. Text normally starts on the left and centres on mobile. An explicit horizontal modifier overrides mobile centring.

Narrow and medium widths have a minimum of `22rem` when space permits. Below that, they fill the available width. The heading and paragraph retain their own line-length limits of `14em` for `h1` and `44ch` for `p`. Top and bottom positions add a small gap at the selected edge.

### Example with medium-width copy at the bottom right

```html
<a class="banner bg-host" href="/excavator-guide.html">
    <div class="banner-copy banner-copy--medium banner-copy--right banner-copy--bottom">
        <h1 class="font-s uppercase">Earthmoving equipment</h1>
        <p>Compare excavator sizes and attachments.</p>
        <span>Explore the guide <span aria-hidden="true">→</span></span>
    </div>

    <div class="background-layer" aria-hidden="true">
        <img class="op-70" alt=""
             data-light="/images/banners/evergreen/earthmoving/bg-light-l.webp"
             data-dark="/images/banners/evergreen/earthmoving/bg-dark-l.webp">
        <div class="grain-bg"></div>
        <div class="tint tint-dark-10 tint-light-5"></div>
    </div>
</a>
```

For a centred hero, use `class="banner-copy banner-copy--center"`. To make a smaller card, add `teaser` to the outer link and use an `h3` in the copy. Keep the call to action as a span inside a linked banner to avoid nesting interactive controls.

See [responsive picture sources](test/test-banner.html), [a hero aligned with the teaser row](test/test-banner-teaser-width.html) and [slider examples](test/test-banner-slider.html). The current earthmoving images contain breakpoint labels. Replace them with campaign artwork before publishing.

## Banner and teaser image sizes

For banners with HTML copy, use these WebP export sizes to match the [earthmoving assets](images/banners/evergreen/earthmoving) and the responsive templates. Dimensions are **width × height in pixels**. The browser selects the file by viewport width, even when a sidebar or slider reduces the space available for the image.

| File suffix | Export size | Aspect ratio | Hero banner viewport | Teaser viewport |
| --- | ---: | ---: | --- | --- |
| `-m.webp` | 900 × 1800 | 1∶2 | Below 768px | Below 768px |
| `-t.webp` | 1536 × 2048 | 3∶4 | 768–1199px | 768px and above |
| `-l.webp` | 1920 × 1200 | 8∶5 | 1200–1800px | Unused |
| `-xl.webp` | 2880 × 1620 | 16∶9 | 1801px and above | Unused |

**Hero banners** use all four sizes. In `<picture>`, list the `<source>` elements in descending order (`xl`, `l`, `t`) followed by the `m` fallback `<img>`. **Teasers** use only the `t` source and `m` fallback, including in [sliders](test/test-banner-slider.html).

### Asset folders and filenames

**Use the containing folder name to distinguish each banner or teaser instance.** Keep filenames consistent across folders. For example, two banners in the same campaign could use `images/banners/2027/01-summer-sale/parts/bg-m.webp` and `images/banners/2027/01-summer-sale/service/bg-m.webp`. Keep all sizes and theme variants for each instance together in its folder.

Replace `{size}` with `m`, `t`, `l` or `xl` from the table above.

| Artwork | Filename pattern | Mobile example |
| --- | --- | --- |
| Shared by both themes | `bg-{size}.webp` | `bg-m.webp` |
| Light theme | `bg-light-{size}.webp` | `bg-light-m.webp` |
| Dark theme | `bg-dark-{size}.webp` | `bg-dark-m.webp` |

- **Shared artwork** uses `srcset` on each `<source>` and `src` on the fallback `<img>`. Export four files for a hero or two for a teaser.
- **Theme-specific artwork** uses `data-light` and `data-dark` on each `<source>` and the fallback `<img>` inside `background-layer`. [theme.js](js/theme.js) selects the matching file. Export eight files for a hero or four for a teaser. The themed pair covers both modes, so omit the shared file for that size.

A teaser reusing the same artwork can reference the hero folder’s mobile and tablet files directly if both crops work.

### Example with shared artwork across themes

Place this inside a hero’s `banner bg-host` link. Replace the example `2027/01-summer-sale/parts/` folder with your artwork folder. The browser selects the image by viewport width. Switching themes keeps the same image because the markup omits `data-light` and `data-dark`.

```html
<div class="background-layer" aria-hidden="true">
    <picture>
        <source media="(min-width: 1801px)" srcset="/images/banners/2027/01-summer-sale/parts/bg-xl.webp">
        <source media="(min-width: 1200px)" srcset="/images/banners/2027/01-summer-sale/parts/bg-l.webp">
        <source media="(min-width: 768px)" srcset="/images/banners/2027/01-summer-sale/parts/bg-t.webp">
        <img src="/images/banners/2027/01-summer-sale/parts/bg-m.webp" alt="">
    </picture>
</div>
```

For a teaser, remove the first two `<source>` elements. For one image at every viewport width, use just the `<img>` directly inside `background-layer`.

### Example with themed artwork

Place this inside a hero’s `banner bg-host` link and load [theme.js](js/theme.js) in the document head. The script sets `srcset` on each source and `src` on the fallback image for the selected theme. The browser then chooses the size by viewport width.

```html
<div class="background-layer" aria-hidden="true">
    <picture>
        <source media="(min-width: 1801px)"
                data-light="/images/banners/evergreen/earthmoving/bg-light-xl.webp"
                data-dark="/images/banners/evergreen/earthmoving/bg-dark-xl.webp">
        <source media="(min-width: 1200px)"
                data-light="/images/banners/evergreen/earthmoving/bg-light-l.webp"
                data-dark="/images/banners/evergreen/earthmoving/bg-dark-l.webp">
        <source media="(min-width: 768px)"
                data-light="/images/banners/evergreen/earthmoving/bg-light-t.webp"
                data-dark="/images/banners/evergreen/earthmoving/bg-dark-t.webp">
        <img
             data-light="/images/banners/evergreen/earthmoving/bg-light-m.webp"
             data-dark="/images/banners/evergreen/earthmoving/bg-dark-m.webp" alt="">
    </picture>
</div>
```

For a themed teaser, keep the 768px source and the fallback image, including both theme attributes on each. When adapting this example, change the folder in all light and dark paths together.

**Check the crop.** The background uses `object-fit: cover` and centres the image by default. A wide teaser can crop much of a portrait image’s top and bottom. Keep the subject near the centre, put headings and calls to action in `banner-copy`, and check both the single-column and multi-column layouts. Adjust the focal point on the host with `style="--bg-position: center 35%"` if needed.

## Two-layer banners

Use `banner bg-host banner--artwork` when the headline, product and call to action are part of the image. See both versions on the [teaser-width demo](test/test-banner-teaser-width.html). The first banner stays the same across themes. The second changes both layers with the appearance picker.

### Image requirements

Use these export sizes for the two-layer examples. The foreground needs separate portrait and landscape compositions. Start with one scalable backdrop per theme. If the portrait crop hides important detail or reduces contrast behind the text, add an [optional mobile backdrop](#optional-mobile-backdrop).

| Layer | Viewport | Export size (width × height) | Format | Behaviour |
| --- | --- | --- | --- | --- |
| Default backdrop | All widths, or 768px and above with a mobile backdrop | 1600 × 1000 viewBox (8∶5) | SVG | `cover` fills the frame and may crop the edges. |
| Optional mobile backdrop | Below 768px | Recommended 1200 × 1680 viewBox (5∶7) | SVG | Matches the portrait frame for a predictable crop with `cover`. |
| Mobile foreground | Below 768px | 1200 × 1680 px (5∶7) | Transparent WebP | `contain` shows the complete portrait design. |
| Wide foreground | 768px and above | 2700 × 1200 px (9∶4) | Transparent WebP | `contain` shows the complete landscape design. |

1. Give each banner its own [asset folder](#asset-folders-and-filenames). Keep the filenames shown below and change the folder path throughout the example.
2. Put decorative textures and colour in the backdrop. Export the foreground with transparency so the backdrop shows through. Leave space inside the artwork for the rounded corners. Check that the headline and action are legible at phone width.
3. Copy the appropriate example into `main`. The `teaser-section hero-row` wrapper aligns the banner with the teaser grid. Keep the decorative `background-layer` first. The second layer uses `background-layer--contain` in place of `banner-copy`.
4. Update the link destination and foreground `alt` to convey the headline and action. Keep the backdrop hidden from assistive technology. The entire banner is one link, including any button drawn in the artwork.
5. Preview both sides of the 768px breakpoint and switch themes. The frame ratios in [layout.styl](stylus/layout.styl) match the exports. Other ratios leave more backdrop visible around the contained image.

### Bottom-aligned artwork

Add `background-layer--bottom` to the contained foreground layer of a hero or teaser to keep the image horizontally centred and flush with the bottom. Leave the backdrop unchanged. See the [dark header example](test/test-banner-sidebar-dark-header.html).

```html
<div class="background-layer background-layer--contain background-layer--bottom">
    <img src="/images/banners/evergreen/excavator-comparison/banner-light-wide.webp"
         alt="Compare excavators. Open the model comparison guide.">
</div>
```

The same classes work with a responsive `<picture>`. When the frame is taller than the fitted image, the extra space sits above the artwork. When the aspect ratios match, alignment has no visible effect. Export the subject right to the bottom edge of the image canvas because transparent padding remains visible as a gap.

### Shared two-layer example

For a single backdrop at all widths, supply **three files** in the [guide folder](images/banners/evergreen/excavator-guide). Use standard `src` and `srcset` attributes so both themes display the same artwork.

```html
<div class="teaser-section hero-row">
    <a class="banner bg-host banner--artwork" href="/excavator-guide.html">
        <div class="background-layer" aria-hidden="true">
            <img src="/images/banners/evergreen/excavator-guide/bg.svg" alt="">
            <div class="grain-bg"></div>
        </div>
        <div class="background-layer background-layer--contain">
            <picture>
                <source media="(min-width: 768px)"
                        srcset="/images/banners/evergreen/excavator-guide/banner-wide.webp">
                <img src="/images/banners/evergreen/excavator-guide/banner-mobile.webp"
                     alt="Find the right excavator. Explore the equipment guide.">
            </picture>
        </div>
    </a>
</div>
```

### Themed two-layer example

Supply **six files** in the [comparison folder](images/banners/evergreen/excavator-comparison), one light and one dark version of each asset. Load `/js/theme.js` in the document head as shown [above](#tradedoor-html-class-reference). Set both `data-light` and `data-dark` on the backdrop, wide source and mobile fallback. Keep the dimensions and message consistent across each pair.

```html
<div class="teaser-section hero-row">
    <a class="banner bg-host banner--artwork" href="/excavator-guide.html#comparison">
        <div class="background-layer" aria-hidden="true">
            <img data-light="/images/banners/evergreen/excavator-comparison/bg-light.svg"
                 data-dark="/images/banners/evergreen/excavator-comparison/bg-dark.svg" alt="">
            <div class="grain-bg"></div>
        </div>
        <div class="background-layer background-layer--contain">
            <picture>
                <source media="(min-width: 768px)"
                        data-light="/images/banners/evergreen/excavator-comparison/banner-light-wide.webp"
                        data-dark="/images/banners/evergreen/excavator-comparison/banner-dark-wide.webp">
                <img data-light="/images/banners/evergreen/excavator-comparison/banner-light-mobile.webp"
                     data-dark="/images/banners/evergreen/excavator-comparison/banner-dark-mobile.webp"
                     alt="Compare excavators. Open the model comparison guide.">
            </picture>
        </div>
    </a>
</div>
```

### Optional mobile backdrop

Replace only the backdrop `<img>` in the first `background-layer` with the appropriate `<picture>` below. Keep the grain and foreground unchanged. The existing backdrop loads from 768px up. Below 768px the browser uses the portrait fallback. Add the mobile files to your banner folder before using these snippets. The shared demo uses the mobile backdrop below. The themed demo uses one backdrop per theme at all widths.

**Shared artwork** uses four files in total when you add `bg-mobile.svg`.

```html
<picture>
    <source media="(min-width: 768px)"
            srcset="/images/banners/evergreen/excavator-guide/bg.svg">
    <img src="/images/banners/evergreen/excavator-guide/bg-mobile.svg" alt="">
</picture>
```

### Full themed example with a mobile backdrop

This version uses **eight files** in one banner folder. The [comparison demo folder](images/banners/evergreen/excavator-comparison) contains six. Add `bg-light-mobile.svg` and `bg-dark-mobile.svg` before using the example below.

| Layer | Viewport | Light theme | Dark theme |
| --- | --- | --- | --- |
| Backdrop | 768px and above | `bg-light.svg` | `bg-dark.svg` |
| Backdrop | Below 768px | `bg-light-mobile.svg` | `bg-dark-mobile.svg` |
| Foreground | 768px and above | `banner-light-wide.webp` | `banner-dark-wide.webp` |
| Foreground | Below 768px | `banner-light-mobile.webp` | `banner-dark-mobile.webp` |

Load `/js/theme.js` and `/css/styles.css` in the document head. Place this block inside `main`. Both layers switch at 768px. The backdrop fills the frame with `cover`, while the foreground uses `contain` to keep the full design visible.

```html
<div class="teaser-section hero-row">
    <a class="banner bg-host banner--artwork" href="/excavator-guide.html#comparison">
        <div class="background-layer" aria-hidden="true">
            <picture>
                <source media="(min-width: 768px)"
                        data-light="/images/banners/evergreen/excavator-comparison/bg-light.svg"
                        data-dark="/images/banners/evergreen/excavator-comparison/bg-dark.svg">
                <img data-light="/images/banners/evergreen/excavator-comparison/bg-light-mobile.svg"
                     data-dark="/images/banners/evergreen/excavator-comparison/bg-dark-mobile.svg" alt="">
            </picture>
            <div class="grain-bg"></div>
        </div>
        <div class="background-layer background-layer--contain">
            <picture>
                <source media="(min-width: 768px)"
                        data-light="/images/banners/evergreen/excavator-comparison/banner-light-wide.webp"
                        data-dark="/images/banners/evergreen/excavator-comparison/banner-dark-wide.webp">
                <img data-light="/images/banners/evergreen/excavator-comparison/banner-light-mobile.webp"
                     data-dark="/images/banners/evergreen/excavator-comparison/banner-dark-mobile.webp"
                     alt="Compare excavators. Open the model comparison guide.">
            </picture>
        </div>
    </a>
</div>
```

## Three-layer banners

Use the third hero on the [teaser-width page](test/test-banner-teaser-width.html) when the subject must touch the bottom while the headline and call to action keep their own position. Use `banner--layered` to identify the three-layer variant. It inherits the same frame dimensions as the other `banner--artwork` heroes.

### Artwork and placement

| Layer in HTML order | Below 768px | 768px and above | Fit and position |
| --- | --- | --- | --- |
| Decorative backdrop | 1200 × 1920 SVG | 1600 × 1000 SVG | `cover`, centred, edges may crop |
| Headline and CTA | 1200 × 1680 SVG | 2700 × 1200 SVG | `contain`, centred canvas |
| Subject cutout | 1200 × 1680 WebP | 2700 × 1200 WebP | `contain`, bottom centre |

The [demo asset folder](images/banners/evergreen/servicing-packages) contains ten files. The backdrop and copy each have light and dark versions at both sizes. Both themes share the two transparent subject images.

1. Design the copy and subject on **matching transparent canvases** for each breakpoint. Keep the blank areas when exporting so the two layers line up. Extend the subject to the bottom edge of its canvas.
2. On wide screens, centre the copy vertically on the left and keep the subject on the right. On mobile, centre the text horizontally in the upper part of its canvas and place the subject below it. Leave enough clearance for the CTA.
3. Keep the layers in the order shown. Only the subject gets `background-layer--bottom`. The frame matches the foreground canvases at 5∶7 on mobile and 9∶4 from 768px up.
4. Load `/js/theme.js` and `/css/styles.css` in the head. Copy the block into `main`, then update the folder paths, destination and copy image’s `alt`. The entire banner is one link. Keep the other layers decorative.
5. Check both themes and both sides of the 768px breakpoint. If you change the frame ratios in [layout.styl](stylus/layout.styl), check that the cutout still clears the text and CTA.

### Complete three-layer example

```html
<div class="teaser-section hero-row">
    <a class="banner bg-host banner--artwork banner--layered" href="/excavator-guide.html#comparison">
        <div class="background-layer" aria-hidden="true">
            <picture>
                <source media="(min-width: 768px)"
                        data-light="/images/banners/evergreen/servicing-packages/bg-light-default.svg"
                        data-dark="/images/banners/evergreen/servicing-packages/bg-dark-default.svg">
                <img data-light="/images/banners/evergreen/servicing-packages/bg-light-mob.svg"
                     data-dark="/images/banners/evergreen/servicing-packages/bg-dark-mob.svg" alt="">
            </picture>
        </div>
        <div class="background-layer background-layer--contain">
            <picture>
                <source media="(min-width: 768px)"
                        data-light="/images/banners/evergreen/servicing-packages/copy-light-wide.svg"
                        data-dark="/images/banners/evergreen/servicing-packages/copy-dark-wide.svg">
                <img data-light="/images/banners/evergreen/servicing-packages/copy-light-mobile.svg"
                     data-dark="/images/banners/evergreen/servicing-packages/copy-dark-mobile.svg"
                     alt="Buying guide. Compare excavators. Compare models.">
            </picture>
        </div>
        <div class="background-layer background-layer--contain background-layer--bottom" aria-hidden="true">
            <picture>
                <source media="(min-width: 768px)" srcset="/images/banners/evergreen/servicing-packages/subject-wide.webp">
                <img src="/images/banners/evergreen/servicing-packages/subject-mobile.webp" alt="">
            </picture>
        </div>
    </a>
</div>
```

## Two-layer teasers

The second row of the [teaser-width demo](test/test-banner-teaser-width.html) uses the same two layers as the image banners in a standard `teaser-grid`. Use **only `m` and `t`** for each layer. The `t` files serve tablet and desktop, including large screens. No `l` or `xl` exports are needed.

| Viewport | Backdrop (cover) | Transparent foreground (contain) |
| --- | --- | --- |
| Below 768px | `bg-m.svg` · 900 × 1800 | `banner-m.svg` · 900 × 720 |
| 768px and above | `bg-t.svg` · 1536 × 2048 | `banner-t.svg` · 900 × 900 |

These are the demo SVG viewBox sizes, width × height. For photographic artwork, export WebP at the corresponding pixel sizes and update the extensions. Preserve transparency on the foreground. The backdrop uses the existing teaser image sizes and may crop heavily. Keep all essential detail, lettering and arrows in the foreground.

1. Create a separate folder per card with four shared files, as in [Machine size](images/banners/evergreen/teaser-machine-size). For themed artwork, supply light and dark versions of each file and use `data-light` and `data-dark` on both layers as in the [themed banner](#themed-two-layer-example). Keep the `m` and `t` suffixes.
2. Append three links after the first three children of the existing `teaser-grid`. Copy the example link once per card, changing its destination, folder and descriptive `alt`. The grid stacks the cards on mobile.
3. Keep both `teaser` and `banner--artwork` on each link. The card follows the standard teaser minimum height of `clamp(18rem, 30vw, 28rem)`. The foreground stays centred even on the first and last cards. Check legibility at 768px, where three cards share the available width.

### Example teaser link

```html
<a class="banner teaser bg-host banner--artwork" href="/excavator-guide.html#machine-size">
    <div class="background-layer" aria-hidden="true">
        <picture>
            <source media="(min-width: 768px)" srcset="/images/banners/evergreen/teaser-machine-size/bg-t.svg">
            <img src="/images/banners/evergreen/teaser-machine-size/bg-m.svg" alt="">
        </picture>
        <div class="grain-bg"></div>
    </div>
    <div class="background-layer background-layer--contain">
        <picture>
            <source media="(min-width: 768px)" srcset="/images/banners/evergreen/teaser-machine-size/banner-t.svg">
            <img src="/images/banners/evergreen/teaser-machine-size/banner-m.svg" alt="Machine size. Check site access.">
        </picture>
    </div>
</a>
```

## Layout

| Class | Apply to | Effect |
| --- | --- | --- |
| `section-container` | Main or section | Centres content up to 1500px wide with responsive padding. |
| `inset-content` | Article, header or div | Centres a readable column up to 75ch wide and wraps long strings. |
| `prose` | Text container | Gives paragraphs and list items a line height of 1.6. |
| `teaser-section` | Section | Shares the section container spacing. A direct `header.inset-content` gets centred text and a 60vw limit from 768px up. |
| `hero-row` | Wrapper alongside `teaser-section` | Aligns the hero with the teaser grid and rounds the direct banner child. |
| `teaser-grid` | Wrapper around teaser links | Three columns, switching to one below 768px or below 1024px on sidebar pages. |
| `banner` | Link | Full-width hero with an 80vh minimum height. A direct child of dashboard `main` uses 67.5vh. |
| `teaser` | Alongside `banner` | Rounded, bottom-aligned card with responsive minimum height. |

```html
<main class="section-container">
    <article class="inset-content prose">
        <h1>Equipment guide</h1>
        <p>Choose a machine for your site.</p>
    </article>
</main>
```

## Typography

| Class | Effect |
| --- | --- |
| `font-p` | Primary font, Satoshi |
| `font-s` | Secondary font, TWK-Everett |
| `fw-700` | Sets font weight with `!important`. Available suffixes are 100, 150, 200, 300, 400, 500, 600, 700, 750, 800 and 900. Actual rendering depends on the font. |
| `uppercase` | Displays uppercase letters without changing the HTML text |
| `text-balance` | Balances wrapping across short lines |
| `text-justify` | Justifies text |

```html
<h2 class="font-s fw-750 uppercase text-balance">Featured equipment</h2>
```

## Backgrounds

| Class | Effect |
| --- | --- |
| `bg-host` | Creates a positioned container for a local background. |
| `background-layer` | Fills its host behind the content. Put it last inside the host. A direct child of `body` is fixed to the viewport. |
| `scroll` | On a body-level `background-layer`, lets the layer scroll with the page. |
| `grain-bg` | Adds a grain texture. Its strength comes from `--grain-opacity`. |

### Tint and opacity

Replace `N` with a percentage number, without a percent sign. **Tint needs the base class** `tint` on the same element. Opacity utilities work on their own.

| Effect | Both themes | Dark only | Light only | Values |
| --- | --- | --- | --- | --- |
| Primary green background | `tint-N` | `tint-dark-N` | `tint-light-N` | 5–50 in steps of 1 |
| Secondary orange background | `tint-secondary-N` | `tint-secondary-dark-N` | `tint-secondary-light-N` | 5–50 in steps of 1 |
| Whole element opacity | `op-N` | `op-dark-N` | `op-light-N` | 10–90 in steps of 5 |

```html
<div class="tint tint-15">Green background, full-strength text</div>
<div class="tint tint-secondary-dark-20 tint-secondary-light-10">Alternative part</div>
<span class="op-dark-70 op-light-50">Supporting text</span>
```

Opacity affects all descendants. To fade only the banner image, put the opacity class on the image or picture. Omit opacity classes for 100% opacity. For a background layer, use `style="--bg-position: right center"` on the host to change the image crop.

## Visibility

Each class hides the element **only in its own viewport range**. Combine classes to hide it across multiple ranges.

| Class | Hidden viewport widths |
| --- | --- |
| `hide-m` | Below 768px |
| `hide-t` | 768px to below 1200px |
| `hide-l` | 1200px through 1800px |
| `hide-xl` | 1801px and above |

```html
<span class="hide-m hide-t">Laptop and large screens</span>
```

## Buttons and forms

Keep `ctaButton` on every variant. Add `uppercase` independently.

```html
<button type="button" class="ctaButton">Login</button>
<button type="button" class="ctaButton ctaButton--glass">Login</button>
<button type="button" class="ctaButton ctaButton--glass-bright uppercase">Add</button>
```

| Class | Use |
| --- | --- |
| `settings-row` | Contains an instruction header and a form. They sit side by side at 960px and above. |
| `settings-form` | Rounded themed form panel |
| `form-fields` | Six-column grid inside the form |
| `field` | Label wrapping an input, select or textarea. Full width by default. |
| `span-2`, `span-3`, `span-4` | On a field, span one third, one half or two thirds from 640px up. |
| `select-field` | Span wrapping a native select for the custom chevron and menu styling |
| `choice` | Label wrapping a radio button or checkbox and its text |
| `form-actions` | Footer for action buttons and status text |
| `parts-card`, `parts-table` | Outer card and table. Keep each main part and its alternatives in one `tbody`. |

See [the component playground](test/test-component-playground.html) for full form and table markup. Its JavaScript simulates saving and ordering locally.

## Navigation

Put `sidebar-dashboard` on the body. Follow the [sidebar example](test/test-banner-sidebar.html) for include and script order. Serve pages over HTTP so the HTML partials can load.

Add `dark-header` to the body to keep the top navigation and logo panel dark in both themes. To request a matching toolbar in supporting browsers, add `<meta name="theme-color" content="#020202">` to the head as in the [dark header example](test/test-banner-sidebar-dark-header.html). This leaves the page theme under the visitor’s control.

### Sidebar links

Add links inside `#equipment-links` in [sidebar.html](includes/sidebar.html). Give each link an accessible name that still works when the sidebar collapses. Replace the example fragment and hint with the destination and description for your link.

```html
<a class="sidebar-link" href="#tools-resources" aria-label="Tools &amp; resources"
   data-hint="Find guides and tools for your machines.">
    <span class="nav-initial nav-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 7a6 6 0 0 1-7.8 7.8l-6.5 6.5a2.8 2.8 0 0 1-4-4l6.5-6.5A6 6 0 0 1 17 3l-4 4 4 4Z"/>
        </svg>
    </span>
    <span class="nav-label">Tools &amp; resources</span>
</a>
```

- `nav-initial nav-icon` centres a 20px icon in a 36px circle. Adjust `--nav-icon-opacity` in [layout.styl](stylus/layout.styl) for the background only. It defaults to 10% in light mode and 20% in dark mode. The `op-*` classes also fade the icon.
- [sidebar.js](js/sidebar.js) sets `activeLink` and `aria-current` by matching the path and fragment. With no fragment it uses the body ID, so `<body id="overview" class="sidebar-dashboard">` selects `#overview` on initial load.
- From 768px, hover and keyboard focus share the active colours. Reserve space for the chevron only when expanded so the icons stay centred when collapsed.
- For a raised label, keep `nav-new` inside `nav-label nav-with-badge` so it can wrap and hides with the text. Include “new” in the link’s accessible name.

```html
<span class="nav-label nav-with-badge">My machines <span class="nav-new">New!</span></span>
```

### Appearance and hints

Keep the [shared theme picker](includes/theme-picker.html) and `hint-switch` together in `sidebar-settings`. The switch uses `#show-hints` and the shared tooltip uses `#sidebar-hint`. Hints default to on and the browser saves the choice under `sidebarHints`.

Add `data-hint` to a sidebar link or a company dropdown link to show a sentence on hover or keyboard focus. Omit it to skip the hint. Avoid a duplicate `title` tooltip. Active links and the company heading have no hints. Below 768px the switch and tooltips are disabled while the theme picker remains available.

### Account menu and notifications

Add profile links inside `.profile .account-panel` in [account-nav.html](includes/account-nav.html), before Sign out. For each sample notification, copy the following structure into `.notifications .account-panel` above Notification settings.

```html
<p class="notification-message">
    <strong>Parts team</strong><br>
    We’ve found an alternative rubber track<span hidden> for your VIO20.</span><button type="button" aria-expanded="false">... Read more</button>
</p>
```

[account-nav.js](js/account-nav.js) counts these messages and updates both the visible label and accessible name of the `#message-centre` link. Keep that exact fragment or update the script selector when changing the destination. Opening the bell clears `notification-dot`. Expanding a message reduces the unread count once. Both demo states reset on reload.

### Letter and image badges

`nav-initial` creates a circular letter badge. Use `part-badge` in the parts table. Add `badge-image` and a background image to replace the visible letter.

```html
<span class="nav-initial op-dark-30 op-light-20" aria-hidden="true">S</span>
<span class="nav-initial badge-image" aria-hidden="true"
      style="background-image: url('/images/avatar-tom.svg')">S</span>
```

Keep an accessible name on the parent link or button when hiding its badge from screen readers.

## Sliders

Use `splide hero-slider` for a fading hero or `splide teaser-slider` for a responsive carousel. The teaser slider displays one card by default, two from 768px and three from 1200px. Copy the track, list, slide and `slider-controls` structure from the [slider page](test/test-banner-slider.html).

Load [Splide core CSS](css/vendor/splide-core.min.css) before the main stylesheet. Load [Splide](js/vendor/splide.min.js) before [slider.js](js/slider.js) at the end of the body.

## Where to edit

| Setting | Source |
| --- | --- |
| Banner positions, containers and dashboard spacing | [layout.styl](stylus/layout.styl) |
| Text alignment, font sizes and line lengths | [typo.styl](stylus/typo.styl) |
| Colours and theme values | [themes.styl](stylus/themes.styl) |
| Sidebar colours, collapsed layout and hints | [default.styl](stylus/default.styl), [responsive.styl](stylus/responsive.styl) and [misc.styl](stylus/misc.styl) |
| Tint and opacity generators | [misc.styl](stylus/misc.styl) |
| Breakpoints and spacing | [variables.styl](stylus/variables.styl) and [responsive.styl](stylus/responsive.styl) |
| Buttons, inputs, table and carousel | [forms.styl](stylus/forms.styl), [parts.styl](stylus/parts.styl) and [slider.styl](stylus/slider.styl) |
