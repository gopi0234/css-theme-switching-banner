# CSS Theme-Switching Banner

A banner that switches between light and dark themes using CSS custom properties. Both themes use the same variable names, so changing one class updates the colors without duplicating the banner styles.

## How it works

The base class sets the light theme. Adding a second class overrides the background and text colors. The banner keeps the same content, spacing, and layout.

## Example

```html
<section class="banner">
  <h1>Welcome back</h1>
  <p>Switch themes to see how the colors change.</p>
</section>
```

```css
.banner {
  --banner-bg: #ffffff;
  --banner-text: #172033;

  background-color: var(--banner-bg);
  color: var(--banner-text);
  padding: clamp(1rem, 5vw, 3rem);
}

.banner.dark {
  --banner-bg: #172033;
  --banner-text: #ffffff;
}
```

## Try the example

1. Save the HTML snippet in `index.html` and put the CSS inside a `<style>` block above the section.
2. Open `index.html` in a browser. The banner should have dark text on a white background.
3. Change `class="banner"` to `class="banner dark"`, save, and refresh. The banner should now have white text on a dark background.
4. Remove `dark` to restore the light theme.

## Check the result

Inspect the banner in your browser’s developer tools. Under **Computed**, compare the values of `background-color` and `color` before and after the class change. Resize the window to check that the text wraps and the padding adapts to the available width.
