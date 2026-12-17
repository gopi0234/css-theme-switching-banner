# Membership savings banner · DoorDash and Instacart

Open `index.html` and switch brands. Both versions show an illustrative delivery fee dropping from $4.99 to $0.00. The membership buttons only open a preview.

## Build and verify

With Node.js 20 or later, run `npm ci` and then `npm test`. This runs the Style Dictionary build, verifies both sets of names and values, and writes [the contrast report](CONTRAST.md). Use `npm run build` for CSS alone.

## What blocked one theme per brand?

The Checkout Membership Banner export (3 December 2026) mixes DoorDash flat slash keys and DTCG `$value` fields with Instacart nested objects and legacy `value` fields. A direct build would expose different names. The two source files keep the exported color paths, types and values, omitting descriptive metadata. Each theme file maps the same eight roles to its own paths.

[config.mjs](config.mjs) resolves each set separately. It normalizes hex case and converts opaque carrot orange from #FF7009FF to #FF7009. Two global :root blocks would override each other, so each file uses a selector matching the brand class. Switching the class on the same banner changes all eight references together.

## Built themes

[DoorDash CSS](dist/doordash.css) uses `.doordash`. [Instacart CSS](dist/instacart.css) uses `.instacart`. Each has eight properties, with seven different values and white CTA text in both. The accent is a decorative top border.

| Shared variable | DoorDash source | Built | Instacart source | Built |
|---|---|---|---|---|
| --banner-background | dd/dashpass/surface | #FFF3F0 | ic.palette.cashew | #FAF1E5 |
| --banner-text | dd/ink/900 | #191919 | ic.text.default | #343538 |
| --banner-heading | dd/ink/1000 | #0D0D0D | ic.palette.kale | #003D29 |
| --banner-accent | dd/brand/dasher-red | #FF3008 | ic.palette.carrot | #FF7009 |
| --fee-original-text | dd/ink/400 | #707070 | ic.text.muted | #686C74 |
| --fee-new-text | dd/status/success | #00832D | ic.palette.kale-light | #0E6B3B |
| --cta-background | dd/button/primary-fill | #EB1700 | ic.action.primary | #003D29 |
| --cta-text | dd/button/primary-label | #FFFFFF | ic.action.on-primary | #FFFFFF |

## Prompt excerpt

> Both themes share the same eight color names, like the banner background and the button text. You'll pick which DoorDash color and which Instacart color fits each name.

## Change note

Replaced the light/dark toggle with two brand classes. Only the struck-through original fee needed contrast corrections. The overrides live in the theme JSON files so the component uses the same CSS for both brands.

| Brand | Export | Final | Contrast before → after |
|---|---|---|---|
| DoorDash | #8A8A8A | #707070 | 3.178 → 4.558 |
| Instacart | #72767E | #686C74 | 4.075 → 4.711 |

All five required pairs per brand meet 4.5:1, including the new fee against the banner background.
