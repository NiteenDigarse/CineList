# 04 – Responsive Web Design and Media Queries

## 1. What is Responsive Web Design?

Responsive Web Design is an approach to building websites that adapt their layout and appearance to different screen sizes.

A responsive website should work properly on:

- Desktop
- Laptop
- Tablet
- Mobile

Example:

A movie website may display four movie cards in one row on a desktop, two on a tablet, and one on a narrow mobile screen.

The goal is to provide a usable experience across different devices.

## 2. Why is Responsive Design Important?

Users access websites through different devices.

Without responsive design:

- Content may overflow the screen.
- Text may become difficult to read.
- Navigation links may not fit.
- Buttons may become difficult to use.
- Users may need horizontal scrolling.

Responsive design helps prevent these problems.

## 3. What is a Viewport?

The Viewport is the visible area of a webpage inside the browser window.

Its width and height depend on the device and browser window size.

For responsive websites, we should include this viewport declaration in the HTML document:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

Explanation:

- `width=device-width` – Sets the viewport width to the device's CSS width.
- `initial-scale=1.0` – Sets the initial zoom level to 100%.

Vite's default `index.html` generally includes this declaration.

## 4. What are Media Queries?

Media Queries allow us to apply CSS rules based on conditions such as viewport width, height, or device characteristics.

Example:

```css
@media (max-width: 600px) {
    body {
        font-size: 14px;
    }
}
```

Explanation:

- `@media` – Starts a media query.
- `max-width: 600px` – Applies the rules when the viewport is 600px wide or narrower.
- The CSS inside the block only applies when the condition matches.

## 5. max-width vs min-width

These are two commonly used media query conditions.

### A. max-width

Applies CSS when the viewport width is at or below a specified value.

```css
@media (max-width: 600px) {
    .container {
        padding: 15px;
    }
}
```

This applies at 600px and below.

### B. min-width

Applies CSS when the viewport width is at or above a specified value.

```css
@media (min-width: 768px) {
    .container {
        padding: 30px;
    }
}
```

This applies at 768px and above.

## 6. Common Responsive Breakpoints

Breakpoints are viewport widths at which a layout changes.

Example reference values:

| Device category | Example width |
|---|---:|
| Small mobile | 320px |
| Mobile | 480px |
| Tablet | 768px |
| Laptop | 1024px |
| Desktop | 1280px |

These are examples, not mandatory standards.

Choose breakpoints based on where your actual layout needs adjustment.

## 7. Mobile-First Design

Mobile-First Design means starting with styles for smaller screens and then adding styles for larger screens.

Example:

```css
.container {
    padding: 15px;
}

@media (min-width: 768px) {
    .container {
        padding: 30px;
    }
}

@media (min-width: 1024px) {
    .container {
        padding: 40px;
    }
}
```

The default styles apply to smaller screens.

Larger screens receive additional or overridden styles.

### Benefits

- Focuses on essential content.
- Encourages simpler layouts.
- Makes it easier to scale up.
- Helps avoid unnecessary complexity on mobile devices.

## 8. Flexible Widths

Fixed widths can cause overflow on smaller screens.

Example of a potentially problematic layout:

```css
.container {
    width: 1000px;
}
```

A better approach:

```css
.container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
}
```

Explanation:

- `width: 100%` – Allows the container to use available width.
- `max-width: 1200px` – Prevents it from growing beyond 1200px.
- `margin: 0 auto` – Centers the container horizontally when there is extra space.

## 9. Responsive Images

Images should fit their containers without causing horizontal overflow.

Common approach:

```css
img {
    max-width: 100%;
    height: auto;
}
```

Explanation:

- `max-width: 100%` – Prevents the image from exceeding its container width.
- `height: auto` – Preserves its aspect ratio.

For movie posters, we may instead use:

```css
.movie-card img {
    width: 100%;
    height: 300px;
    object-fit: cover;
}
```

`object-fit: cover` fills the defined image area while preserving the image's proportions, cropping parts when necessary.

## 10. Responsive Flexbox

Flexbox can help elements adapt to available space.

Example:

```css
.nav-links {
    display: flex;
    gap: 20px;
}

@media (max-width: 600px) {
    .nav-links {
        gap: 10px;
    }
}
```

We can also allow items to wrap:

```css
.container {
    display: flex;
    flex-wrap: wrap;
}
```

This allows items to move onto another line when there is insufficient space.

## 11. Responsive Grid

CSS Grid can automatically adjust columns according to available space.

Example:

```css
.movie-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 24px;
}
```

This layout:

- Fits as many columns as possible.
- Maintains a minimum column width of 220px.
- Allows columns to grow.
- Adjusts the number of columns as the available width changes.

This is useful for movie galleries and product listings.

## 12. Responsive Design in CineList

We have already used a media query in `Navbar.css`.

```css
@media (max-width: 600px) {
    .navbar {
        padding: 16px 20px;
    }

    .nav-links {
        gap: 12px;
    }

    .nav-links a {
        font-size: 13px;
    }

    .logo {
        font-size: 22px;
    }
}
```

### Understanding the Changes

When the viewport width is 600px or narrower:

- Navbar padding decreases.
- Navigation link spacing decreases.
- Link font size decreases.
- Logo font size decreases.

This helps the Navbar fit smaller screens.

Our movie gallery also uses responsive CSS Grid:

```css
.movie-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 24px;
}
```

## 13. Common Responsive Design Problems

| Problem | Possible solution |
|---|---|
| Horizontal scrolling | Check fixed widths and overflowing elements |
| Images overflowing | Use `max-width: 100%` |
| Navigation links not fitting | Adjust gaps, font sizes, or layout |
| Cards becoming too narrow | Use Grid with `minmax()` |
| Text becoming too small | Adjust typography for smaller screens |
| Elements overlapping | Review widths, positioning, and wrapping |

## 14. Common Mistakes

1. Using fixed pixel widths for every container.
2. Choosing breakpoints without testing the actual layout.
3. Forgetting the viewport meta tag.
4. Assuming one media query makes the entire website responsive.
5. Ignoring image dimensions.
6. Testing only on desktop.
7. Hiding important content unnecessarily on mobile.

## 15. Interview Questions

1. What is Responsive Web Design?
2. Why is responsive design important?
3. What is a Viewport?
4. What is a CSS Media Query?
5. What is the difference between `min-width` and `max-width`?
6. What is Mobile-First Design?
7. What is a CSS breakpoint?
8. How can you prevent horizontal scrolling?
9. How can CSS Grid create responsive layouts?
10. How can Flexbox help with responsive design?
11. What is the purpose of `max-width: 100%` on images?
12. How would you test a website on different screen sizes?

## 16. CineList Practical Implementation

CSS concepts used:

- Responsive Web Design.
- Viewport configuration.
- Media Queries.
- `min-width` and `max-width`.
- Mobile-First Design.
- Flexible container widths.
- Responsive images.
- Responsive Flexbox.
- Responsive CSS Grid.

Practical usage:

- Mobile-friendly Navbar.
- Responsive movie card gallery.
- Flexible search layout.
- Better content spacing on smaller screens.

---

**Status:** Documented and partially implemented

**Project:** CineList

**Category:** Frontend – Responsive Web Design