# Lagoon Flowers in Abu Dhabi

## Art direction

### Typography

Literata Light, weight 300 and optical size 72, sets the name, headings and process figures. The fine strokes and broad double loop of the g make room for the F on the offset cover. Quattrocento Sans Regular sets the reading lines, captions, links and controls at 16px or larger. Use Noto Naskh Arabic Regular solely for the joined, right-to-left shop name in Contact and the footer. Each font uses a local WOFF2 subset with shaping features intact. See the [font licenses](fonts/licenses/).

### Layout signature

Imagine the surface of water around a bundle of crossing stems. Two fine elliptical ripples under a loose bloom give the journal its small mark. A centred name balances Menu on the left and the bloom on the right. The cover has a large stepped title on phones. On wide screens the name opens into a single line with a separate narrow column for the caption. The contents open down the page, with a folded-in list of the four flower services and a pressed sprig beside the current page.

A high oval detail sits in the first story like a cutting on paper. The Home flower index pairs flowing titles with a portrait that changes on selection. The flowers page opens out into alternating narrow and wide plates with the descriptions set in the margins. Each service follows the hands in a sequence of 4:5 views with one gently curved corner. Place the numeral at the foot of each plate beside a fine line, then set the caption in its own space. Let the images change sides on larger screens. A touch-controlled row holds the finer details. The gallery alternates studies of the whole arrangement and small fragments, with a full-size view on request.

Use generous unprinted parchment, short lines in the shape of a ripple and quiet changes to eucalyptus mist or clay blush. The last shop portrait rests in an oval beside the directions. On clay, the full fading Literata wordmark sits below the link columns and address. Keep the page still until the reader opens a menu, selects a flower style or moves through a study. Honour reduced motion throughout.

## Palette and contrast

| Token | Hex | Use |
|---|---|---|
| parchment | #FBF7F0 | main page background |
| eucalyptus mist | #ECF0E9 | alternating section bands, cards |
| clay blush | #F5EAE4 | calm panels, image mats, footer |
| deep lagoon | #1F4647 | primary buttons, floating WhatsApp icon, small details |
| sage | #9FB2A2 | decorative stems, hairlines, botanical ornament |
| dusty rose | #D4A89C | decorative soft accents |
| lagoon ink | #1B2A2B | headings, body text, links |
| deep teal | #2C5856 | small labels, numerals, captions |
| soft moss | #4D5A55 | secondary text |

Parchment, mist and clay carry the full-width sections. The [palette check](qa/contrast.py) measures 12 foreground and background combinations. Soft moss on clay blush has the lowest contrast at 6.11:1. Parchment on deep lagoon measures 9.71:1.

The [hero contrast check](qa/hero-contrast.mjs) samples the photograph behind the heading, caption, links and navigation. The [brightness check](qa/hero-brightness.mjs) compares the area between the two fades with the same image and crop after disabling both fades.

## Business and image notes

- Each page has a WhatsApp message for its subject. The phone and WhatsApp number is 055 267 2267. Confirm it with the owner before sharing.
- The closing area shows the supplied Google rating of 4.7 and links to the shop’s place on the map. Opening times are confirmed on WhatsApp. Instagram appears on Contact and in the footer.
- The 32 approved photographs illustrate flower styles and ordering steps. They make no claim about specific staff, customers or orders.
- Home switches from the vase of flowers to the worktable at 768px. The [1200 × 630 preview](images/whatsapp-preview.jpg) uses the portrait bouquet.
- The four service covers show the work in progress. Keep the tying hands, the placement of the rose, the bow beside the box and the line of table flowers in view. Other covers focus on flowers, tools and the shop.
- The process images use 4:5 portraits. The steps follow the visible actions, including holding the bunch where the stems cross, misting the finished arrangement and tucking in a card.
- Style inspiration starts with the peony study. Contact starts with the evening counter and ends with the shop corner.

## Hero and body image map

| Page | Hero | Body images in reading order | Closing |
|---|---|---|---|
| [Home](index.html) | hero-mobile / hero-wide | detail-1, svc-bouquets, svc-arrangements, svc-gifts, svc-occasions, guide-care, gallery-2, gallery-3 | closing |
| [The flowers](flowers.html) | flower-buckets | svc-bouquets, svc-arrangements, svc-gifts, svc-occasions | closing |
| [Bouquets](services/bouquets.html) | svc-bouquets | step-bq-select, step-bq-spiral, step-bq-wrap, gallery-3 | closing |
| [Arrangements](services/arrangements.html) | svc-arrangements | step-ar-condition, step-ar-place, step-ar-finish, gallery-2 | closing |
| [Flowers & gifts](services/flowers-and-gifts.html) | svc-gifts | step-gift-pick, step-gift-pair, step-gift-card, detail-2, ribbon-tray | closing |
| [Occasion flowers](services/occasion-flowers.html) | svc-occasions | step-occ-plan, step-occ-build, step-occ-table, flower-buckets | closing |
| [How to order](how-to-order.html) | ribbon-tray | step-message, step-welcome, step-bq-select, step-bq-spiral, step-gift-card, step-bq-wrap, step-ar-finish, step-handover | closing |
| [Flower-care guide](flower-care-guide.html) | guide-care | step-ar-condition, detail-1 | closing |
| [Style inspiration](style-inspiration.html) | gallery-1 | gallery-2, gallery-3, flower-buckets, studio-bench, detail-1 | closing |
| [About](about.html) | about-shop | studio-bench | closing |
| [FAQ & ordering](faq.html) | studio-bench | Text only | closing |
| [Contact](contact.html) | closing | step-message | about-shop |

## Section references

The footer adapts [Footer with Big Wordmark](https://21st.dev/@vilqor/components/wordmark-footer). The other components are visual references for the local HTML, CSS and JavaScript. The ripples stay still. Visitors control the gallery.

### Home (index.html)

| Section | Component reference |
|---|---|
| Masthead and contents | [Stacking Navbar (@chetanverma16)](https://21st.dev/@chetanverma16/components/stacking-navbar) |
| Home cover | [Hero 1 (@jahed)](https://21st.dev/@jahed/components/hero-1) |
| Bloom, ripples and dividers | [Scroll Text Marquee (@uilayout.contact)](https://21st.dev/@uilayout.contact/components/scroll-text-marquee) |
| Where the stems cross | [Interactive Timeline (@shadcnspace)](https://21st.dev/@shadcnspace/components/timeline-02) |
| The flowers | [Fluid Hover Highlight (@educalvolpz)](https://21st.dev/@educalvolpz/components/fluid-hover-highlight) |
| Among the buckets | [How It Works Steps (@ln-dev7)](https://21st.dev/@ln-dev7/components/how-it-works-01) |
| Below the waterline | [Comparison Section (@mohammadshehadeh)](https://21st.dev/@mohammadshehadeh/components/comparison-03) |
| Style inspiration | [Hover Expand (@educalvolpz)](https://21st.dev/@educalvolpz/components/hover-expand) |
| What’s in bloom? | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| Floating WhatsApp link | [Share Buttons (@goosen-x)](https://21st.dev/@goosen-x/components/gooseui-share-buttons) |
| Big Wordmark footer | [Footer with Big Wordmark (@vilqor)](https://21st.dev/@vilqor/components/wordmark-footer) |

### The flowers (flowers.html)

| Section | Component reference |
|---|---|
| Masthead and contents | [Stacking Navbar (@chetanverma16)](https://21st.dev/@chetanverma16/components/stacking-navbar) |
| The flowers cover | [Hero 1 (@jahed)](https://21st.dev/@jahed/components/hero-1) |
| Bloom, ripples and dividers | [Scroll Text Marquee (@uilayout.contact)](https://21st.dev/@uilayout.contact/components/scroll-text-marquee) |
| Choosing flowers | [Fluid Hover Highlight (@educalvolpz)](https://21st.dev/@educalvolpz/components/fluid-hover-highlight) |
| In season | [Product Feature Card (@kavikatiyar)](https://21st.dev/@kavikatiyar/components/product-feature-card) |
| What’s in bloom? | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| Floating WhatsApp link | [Share Buttons (@goosen-x)](https://21st.dev/@goosen-x/components/gooseui-share-buttons) |
| Big Wordmark footer | [Footer with Big Wordmark (@vilqor)](https://21st.dev/@vilqor/components/wordmark-footer) |

### Bouquets (services/bouquets.html)

| Section | Component reference |
|---|---|
| Masthead and contents | [Stacking Navbar (@chetanverma16)](https://21st.dev/@chetanverma16/components/stacking-navbar) |
| Bouquets cover | [Hero 1 (@jahed)](https://21st.dev/@jahed/components/hero-1) |
| Bloom, ripples and dividers | [Scroll Text Marquee (@uilayout.contact)](https://21st.dev/@uilayout.contact/components/scroll-text-marquee) |
| The curve of a stem | [Interactive Timeline (@shadcnspace)](https://21st.dev/@shadcnspace/components/timeline-02) |
| What’s included | [Product Feature Card (@kavikatiyar)](https://21st.dev/@kavikatiyar/components/product-feature-card) |
| Tying a bouquet | [How It Works Steps (@ln-dev7)](https://21st.dev/@ln-dev7/components/how-it-works-01) |
| Under the paper | [Cards Rotate Slider (@hyperiux)](https://21st.dev/@hyperiux/components/cards-rotate-slider) |
| Who it’s for | [Comparison Section (@mohammadshehadeh)](https://21st.dev/@mohammadshehadeh/components/comparison-03) |
| Choosing a bouquet | [FAQ Section (@moumensoliman)](https://21st.dev/@moumensoliman/components/faq-section-shadcnui) |
| Service enquiry | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| What’s in bloom? | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| Floating WhatsApp link | [Share Buttons (@goosen-x)](https://21st.dev/@goosen-x/components/gooseui-share-buttons) |
| Big Wordmark footer | [Footer with Big Wordmark (@vilqor)](https://21st.dev/@vilqor/components/wordmark-footer) |

### Arrangements (services/arrangements.html)

| Section | Component reference |
|---|---|
| Masthead and contents | [Stacking Navbar (@chetanverma16)](https://21st.dev/@chetanverma16/components/stacking-navbar) |
| Arrangements cover | [Hero 1 (@jahed)](https://21st.dev/@jahed/components/hero-1) |
| Bloom, ripples and dividers | [Scroll Text Marquee (@uilayout.contact)](https://21st.dev/@uilayout.contact/components/scroll-text-marquee) |
| Start with the rim | [Interactive Timeline (@shadcnspace)](https://21st.dev/@shadcnspace/components/timeline-02) |
| What’s included | [Product Feature Card (@kavikatiyar)](https://21st.dev/@kavikatiyar/components/product-feature-card) |
| Filling a bowl or vase | [How It Works Steps (@ln-dev7)](https://21st.dev/@ln-dev7/components/how-it-works-01) |
| A study in proportion | [Cards Rotate Slider (@hyperiux)](https://21st.dev/@hyperiux/components/cards-rotate-slider) |
| Who it’s for | [Comparison Section (@mohammadshehadeh)](https://21st.dev/@mohammadshehadeh/components/comparison-03) |
| Finding the right shape | [FAQ Section (@moumensoliman)](https://21st.dev/@moumensoliman/components/faq-section-shadcnui) |
| Service enquiry | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| What’s in bloom? | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| Floating WhatsApp link | [Share Buttons (@goosen-x)](https://21st.dev/@goosen-x/components/gooseui-share-buttons) |
| Big Wordmark footer | [Footer with Big Wordmark (@vilqor)](https://21st.dev/@vilqor/components/wordmark-footer) |

### Flowers & gifts (services/flowers-and-gifts.html)

| Section | Component reference |
|---|---|
| Masthead and contents | [Stacking Navbar (@chetanverma16)](https://21st.dev/@chetanverma16/components/stacking-navbar) |
| Flowers & gifts cover | [Hero 1 (@jahed)](https://21st.dev/@jahed/components/hero-1) |
| Bloom, ripples and dividers | [Scroll Text Marquee (@uilayout.contact)](https://21st.dev/@uilayout.contact/components/scroll-text-marquee) |
| A colour in common | [Interactive Timeline (@shadcnspace)](https://21st.dev/@shadcnspace/components/timeline-02) |
| What’s included | [Product Feature Card (@kavikatiyar)](https://21st.dev/@kavikatiyar/components/product-feature-card) |
| Pairing a gift with flowers | [How It Works Steps (@ln-dev7)](https://21st.dev/@ln-dev7/components/how-it-works-01) |
| Ribbon and paper | [Cards Rotate Slider (@hyperiux)](https://21st.dev/@hyperiux/components/cards-rotate-slider) |
| Who it’s for | [Comparison Section (@mohammadshehadeh)](https://21st.dev/@mohammadshehadeh/components/comparison-03) |
| Sending a gift | [FAQ Section (@moumensoliman)](https://21st.dev/@moumensoliman/components/faq-section-shadcnui) |
| Service enquiry | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| What’s in bloom? | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| Floating WhatsApp link | [Share Buttons (@goosen-x)](https://21st.dev/@goosen-x/components/gooseui-share-buttons) |
| Big Wordmark footer | [Footer with Big Wordmark (@vilqor)](https://21st.dev/@vilqor/components/wordmark-footer) |

### Occasion flowers (services/occasion-flowers.html)

| Section | Component reference |
|---|---|
| Masthead and contents | [Stacking Navbar (@chetanverma16)](https://21st.dev/@chetanverma16/components/stacking-navbar) |
| Occasion flowers cover | [Hero 1 (@jahed)](https://21st.dev/@jahed/components/hero-1) |
| Bloom, ripples and dividers | [Scroll Text Marquee (@uilayout.contact)](https://21st.dev/@uilayout.contact/components/scroll-text-marquee) |
| Across the table | [Interactive Timeline (@shadcnspace)](https://21st.dev/@shadcnspace/components/timeline-02) |
| What’s included | [Product Feature Card (@kavikatiyar)](https://21st.dev/@kavikatiyar/components/product-feature-card) |
| Planning the centrepiece | [How It Works Steps (@ln-dev7)](https://21st.dev/@ln-dev7/components/how-it-works-01) |
| Choosing the stems | [Cards Rotate Slider (@hyperiux)](https://21st.dev/@hyperiux/components/cards-rotate-slider) |
| Who it’s for | [Comparison Section (@mohammadshehadeh)](https://21st.dev/@mohammadshehadeh/components/comparison-03) |
| Flowers for a gathering | [FAQ Section (@moumensoliman)](https://21st.dev/@moumensoliman/components/faq-section-shadcnui) |
| Service enquiry | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| What’s in bloom? | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| Floating WhatsApp link | [Share Buttons (@goosen-x)](https://21st.dev/@goosen-x/components/gooseui-share-buttons) |
| Big Wordmark footer | [Footer with Big Wordmark (@vilqor)](https://21st.dev/@vilqor/components/wordmark-footer) |

### How to order (how-to-order.html)

| Section | Component reference |
|---|---|
| Masthead and contents | [Stacking Navbar (@chetanverma16)](https://21st.dev/@chetanverma16/components/stacking-navbar) |
| How to order cover | [Hero 1 (@jahed)](https://21st.dev/@jahed/components/hero-1) |
| Bloom, ripples and dividers | [Scroll Text Marquee (@uilayout.contact)](https://21st.dev/@uilayout.contact/components/scroll-text-marquee) |
| A flower order in eight steps | [How It Works Steps (@ln-dev7)](https://21st.dev/@ln-dev7/components/how-it-works-01) |
| A question about your order? | [FAQ Section (@moumensoliman)](https://21st.dev/@moumensoliman/components/faq-section-shadcnui) |
| What’s in bloom? | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| Floating WhatsApp link | [Share Buttons (@goosen-x)](https://21st.dev/@goosen-x/components/gooseui-share-buttons) |
| Big Wordmark footer | [Footer with Big Wordmark (@vilqor)](https://21st.dev/@vilqor/components/wordmark-footer) |

### Flower-care guide (flower-care-guide.html)

| Section | Component reference |
|---|---|
| Masthead and contents | [Stacking Navbar (@chetanverma16)](https://21st.dev/@chetanverma16/components/stacking-navbar) |
| Flower-care guide cover | [Hero 1 (@jahed)](https://21st.dev/@jahed/components/hero-1) |
| Bloom, ripples and dividers | [Scroll Text Marquee (@uilayout.contact)](https://21st.dev/@uilayout.contact/components/scroll-text-marquee) |
| Before the vase | [Comparison Section (@mohammadshehadeh)](https://21st.dev/@mohammadshehadeh/components/comparison-03) |
| After the first cut | [Comparison Section (@mohammadshehadeh)](https://21st.dev/@mohammadshehadeh/components/comparison-03) |
| A box or a basket? | [FAQ Section (@moumensoliman)](https://21st.dev/@moumensoliman/components/faq-section-shadcnui) |
| What’s in bloom? | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| Floating WhatsApp link | [Share Buttons (@goosen-x)](https://21st.dev/@goosen-x/components/gooseui-share-buttons) |
| Big Wordmark footer | [Footer with Big Wordmark (@vilqor)](https://21st.dev/@vilqor/components/wordmark-footer) |

### Style inspiration (style-inspiration.html)

| Section | Component reference |
|---|---|
| Masthead and contents | [Stacking Navbar (@chetanverma16)](https://21st.dev/@chetanverma16/components/stacking-navbar) |
| Style inspiration cover | [Hero 1 (@jahed)](https://21st.dev/@jahed/components/hero-1) |
| Bloom, ripples and dividers | [Scroll Text Marquee (@uilayout.contact)](https://21st.dev/@uilayout.contact/components/scroll-text-marquee) |
| A bowl and a bouquet | [Hover Expand (@educalvolpz)](https://21st.dev/@educalvolpz/components/hover-expand) |
| At the flower bench | [Hover Expand (@educalvolpz)](https://21st.dev/@educalvolpz/components/hover-expand) |
| One open rose | [Hover Expand (@educalvolpz)](https://21st.dev/@educalvolpz/components/hover-expand) |
| What’s in bloom? | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| Floating WhatsApp link | [Share Buttons (@goosen-x)](https://21st.dev/@goosen-x/components/gooseui-share-buttons) |
| Big Wordmark footer | [Footer with Big Wordmark (@vilqor)](https://21st.dev/@vilqor/components/wordmark-footer) |

### About (about.html)

| Section | Component reference |
|---|---|
| Masthead and contents | [Stacking Navbar (@chetanverma16)](https://21st.dev/@chetanverma16/components/stacking-navbar) |
| About cover | [Hero 1 (@jahed)](https://21st.dev/@jahed/components/hero-1) |
| Bloom, ripples and dividers | [Scroll Text Marquee (@uilayout.contact)](https://21st.dev/@uilayout.contact/components/scroll-text-marquee) |
| A florist in the neighbourhood | [Interactive Timeline (@shadcnspace)](https://21st.dev/@shadcnspace/components/timeline-02) |
| The view from a chair | [Interactive Timeline (@shadcnspace)](https://21st.dev/@shadcnspace/components/timeline-02) |
| A place for a favourite | [Interactive Timeline (@shadcnspace)](https://21st.dev/@shadcnspace/components/timeline-02) |
| What’s in bloom? | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| Floating WhatsApp link | [Share Buttons (@goosen-x)](https://21st.dev/@goosen-x/components/gooseui-share-buttons) |
| Big Wordmark footer | [Footer with Big Wordmark (@vilqor)](https://21st.dev/@vilqor/components/wordmark-footer) |

### FAQ & ordering (faq.html)

| Section | Component reference |
|---|---|
| Masthead and contents | [Stacking Navbar (@chetanverma16)](https://21st.dev/@chetanverma16/components/stacking-navbar) |
| FAQ & ordering cover | [Hero 1 (@jahed)](https://21st.dev/@jahed/components/hero-1) |
| Bloom, ripples and dividers | [Scroll Text Marquee (@uilayout.contact)](https://21st.dev/@uilayout.contact/components/scroll-text-marquee) |
| How it works | [FAQ Section (@moumensoliman)](https://21st.dev/@moumensoliman/components/faq-section-shadcnui) |
| Before you order | [FAQ Section (@moumensoliman)](https://21st.dev/@moumensoliman/components/faq-section-shadcnui) |
| What’s in bloom? | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| Floating WhatsApp link | [Share Buttons (@goosen-x)](https://21st.dev/@goosen-x/components/gooseui-share-buttons) |
| Big Wordmark footer | [Footer with Big Wordmark (@vilqor)](https://21st.dev/@vilqor/components/wordmark-footer) |

### Contact (contact.html)

| Section | Component reference |
|---|---|
| Masthead and contents | [Stacking Navbar (@chetanverma16)](https://21st.dev/@chetanverma16/components/stacking-navbar) |
| Contact cover | [Hero 1 (@jahed)](https://21st.dev/@jahed/components/hero-1) |
| Bloom, ripples and dividers | [Scroll Text Marquee (@uilayout.contact)](https://21st.dev/@uilayout.contact/components/scroll-text-marquee) |
| Lagoon Flowers | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| Before you visit | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| What’s in bloom? | [Expanded Map (@dev.shejanmahamud)](https://21st.dev/@dev.shejanmahamud/components/expanded-map) |
| Floating WhatsApp link | [Share Buttons (@goosen-x)](https://21st.dev/@goosen-x/components/gooseui-share-buttons) |
| Big Wordmark footer | [Footer with Big Wordmark (@vilqor)](https://21st.dev/@vilqor/components/wordmark-footer) |

## Slot inventory

| Slot | Ratio | Source dimensions | Largest WebP | Image description |
|---|---|---|---|---|
| hero-mobile | 9:16 | 720 × 1280 | 720 × 1280 | A tall clear vase holds blush roses, white ranunculus, lisianthus and eucalyptus beside zinc buckets. |
| hero-wide | 16:9 | 1280 × 720 | 1120 × 630 | White flowers in a teal vase sit on an oak table with loose stems and rolls of wrapping paper. |
| svc-bouquets | 4:5 | 864 × 1152 | 864 × 1080 | A florist ties blush roses, white ranunculus and eucalyptus together by hand. |
| svc-arrangements | 4:5 | 864 × 1152 | 864 × 1080 | A florist sets a white rose among hydrangeas in a low teal vase. |
| svc-gifts | 4:5 | 864 × 1152 | 864 × 1080 | Hands tie silk ribbon around a wrapped bouquet beside a small gift box. |
| svc-occasions | 4:5 | 864 × 1152 | 864 × 1080 | A florist arranges pale roses and lisianthus along a low table centrepiece. |
| step-bq-select | 4:5 | 864 × 1152 | 864 × 1080 | Hands select blush roses from a zinc bucket beside white flowers and eucalyptus. |
| step-bq-spiral | 4:5 | 864 × 1152 | 864 × 1080 | A florist holds a wrapped bouquet where the stems cross and fan out. |
| step-bq-wrap | 4:5 | 864 × 1152 | 864 × 1080 | A florist draws parchment and sage tissue around a bouquet. |
| step-ar-condition | 4:5 | 864 × 1152 | 864 × 1080 | Hands trim bare stems at an angle with snips over a sink of water. |
| step-ar-place | 4:5 | 864 × 1152 | 864 × 1080 | Hands tuck a sprig among white hydrangeas and garden roses in a wide ceramic bowl. |
| step-ar-finish | 4:5 | 864 × 1152 | 864 × 1080 | A florist mists a finished arrangement of roses and greenery in a zinc container. |
| step-gift-pick | 4:5 | 864 × 1152 | 864 × 1080 | A customer points to blush roses while a florist holds up a stem. |
| step-gift-pair | 4:5 | 864 × 1152 | 864 × 1080 | Hands set a small gift box next to pink and white flowers on a sheet of parchment. |
| step-gift-card | 4:5 | 864 × 1152 | 864 × 1080 | A hand slides a blank cream card between the flowers of a ribboned bouquet. |
| step-occ-plan | 4:5 | 864 × 1152 | 864 × 1080 | A florist and a customer look over stems and colour samples laid out together. |
| step-occ-build | 4:5 | 864 × 1152 | 864 × 1080 | A florist tucks a sprig of eucalyptus between pink and white roses in a low centrepiece. |
| step-occ-table | 4:5 | 864 × 1152 | 864 × 1080 | A low line of pale roses and eucalyptus runs between folded linen and glass holders. |
| flower-buckets | 4:5 | 864 × 1152 | 864 × 1080 | Zinc buckets of peonies, roses and loose greenery stand against a sage wall. |
| ribbon-tray | 4:5 | 864 × 1152 | 864 × 1080 | Silk ribbons, snips, twine and folded paper rest on an oak tray. |
| studio-bench | 4:5 | 864 × 1152 | 864 × 1080 | A bouquet stands in a teal vase beside snips and offcuts on a worktable. |
| step-message | 4:5 | 864 × 1152 | 864 × 1080 | Hands hold a phone beside a cup of tea and a zinc bucket of pink roses. |
| step-welcome | 4:5 | 864 × 1152 | 864 × 1080 | A florist greets a customer across a counter with buckets of flowers behind them. |
| step-handover | 4:5 | 864 × 1152 | 864 × 1080 | A customer in a black abaya receives a paper-wrapped bouquet across the counter. |
| guide-care | 4:5 | 864 × 1152 | 864 × 1080 | A jug and a clear vase of water sit on linen beside snips, trimmed stems and leaves. |
| about-shop | 4:5 | 864 × 1152 | 864 × 1080 | Ceramic vases line oak shelves beside a bucket of eucalyptus and a cane chair. |
| detail-1 | 1:1 | 1024 × 1024 | 1024 × 1024 | Dew beads along the curved petals of a blush garden rose. |
| detail-2 | 1:1 | 1024 × 1024 | 1024 × 1024 | A dusty rose silk bow gathers paper around the cut stems. |
| gallery-1 | 4:5 | 864 × 1152 | 864 × 1080 | White and pink peonies open above eucalyptus in a glass vase on pale stone. |
| gallery-2 | 4:5 | 864 × 1152 | 864 × 1080 | Greenery trails from a deep teal bowl of white roses and ranunculus. |
| gallery-3 | 4:5 | 864 × 1152 | 864 × 1080 | Pink lisianthus and eucalyptus rest in a parchment wrap on an oak bench. |
| closing | 4:5 | 864 × 1152 | 864 × 1080 | Warm lamplight falls across buckets of flowers and a bouquet on the counter. |
