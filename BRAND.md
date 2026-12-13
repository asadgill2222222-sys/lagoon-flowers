# Lagoon Flowers

Lagoon Flowers is a florist and flower designer in Mohamed Bin Zayed City, Abu Dhabi. The shop’s pages cover bouquets, arrangements, flowers and gifts, and occasion flowers.

## Mood

The site has the feel of a pressed-flower folio. Warm parchment, eucalyptus sage, dusty rose and deep teal frame the hand-tied stems, folds in the wrapping paper and reflections in the water.

## Palette

| Token | Hex | Use |
|---|---|---|
| parchment | #FBF7F0 | main page background |
| eucalyptus mist | #ECF0E9 | alternating section bands, cards |
| clay blush | #F5EAE4 | calm panels, image mats, footer |
| deep lagoon | #1F4647 | primary buttons, floating WhatsApp icon, small details (a muted deep teal reserved for small areas) |
| sage | #9FB2A2 | Decorative stems, hairlines, botanical ornament (never text) |
| dusty rose | #D4A89C | Decorative soft accents |
| lagoon ink | #1B2A2B | headings, body text, links |
| deep teal | #2C5856 | small labels, numerals, captions |
| soft moss | #4D5A55 | secondary text |

### Contrast (WCAG, calculated)

| Text | parchment #FBF7F0 | eucalyptus mist #ECF0E9 | clay blush #F5EAE4 |
|---|---:|---:|---:|
| lagoon ink #1B2A2B | 13.92 | 12.89 | 12.58 |
| deep teal #2C5856 | 7.46 | 6.90 | 6.74 |
| soft moss #4D5A55 | 6.76 | 6.26 | 6.11 |

- parchment #FBF7F0 on deep lagoon #1F4647 gives 9.71:1
- pale eucalyptus #CFE1D5 on deep lagoon #1F4647 gives 7.60:1

Soft moss on clay blush gives the lowest contrast at 6.11:1. Decorative colours are never used for text.

## Typography

Literata Light, weight 300 and optical size 72, sets the name, headings and process figures. The fine strokes and broad double loop of the g make room for the F on the offset cover. Quattrocento Sans Regular sets the reading lines, captions, links and controls at 16px or larger. Use Noto Naskh Arabic Regular solely for the joined, right-to-left shop name in Contact and the footer. Each font uses a local WOFF2 subset with shaping features intact. See the [font licenses](fonts/licenses/).

## Layout signature

Imagine the surface of water around a bundle of crossing stems. Two fine elliptical ripples under a loose bloom give the journal its small mark. A centred name balances Menu on the left and the bloom on the right. The cover has a large stepped title on phones. On wide screens the name opens into a single line with a separate narrow column for the caption. The contents open down the page, with a folded-in list of the four flower services and a pressed sprig beside the current page.

A high oval detail sits in the first story like a cutting on paper. The Home flower index pairs flowing titles with a portrait that changes on selection. The flowers page opens out into alternating narrow and wide plates with the descriptions set in the margins. Each service follows the hands in a sequence of 4:5 views with one gently curved corner. Place the numeral at the foot of each plate beside a fine line, then set the caption in its own space. Let the images change sides on larger screens. A touch-controlled row holds the finer details. The gallery alternates studies of the whole arrangement and small fragments, with a full-size view on request.

Use generous unprinted parchment, short lines in the shape of a ripple and quiet changes to eucalyptus mist or clay blush. The last shop portrait rests in an oval beside the directions. On clay, the full fading Literata wordmark sits below the link columns and address. Keep the page still until the reader opens a menu, selects a flower style or moves through a study. Honour reduced motion throughout.

## Photography and navigation

The cover photograph extends to every edge. Keep the short fade behind the masthead and the lower gradient behind the title. The middle of the image stays at its original brightness.

The footer adapts [Footer with Big Wordmark](https://21st.dev/@vilqor/components/wordmark-footer) to the Lagoon Flowers palette and typography. It uses three link columns on wide screens and expandable groups on phones.

[Page and image notes](SECTIONS.md) document the approved page sequence, crops and component references.
