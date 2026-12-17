# 02 – CSS Box Model and Spacing

## 1. What is the CSS Box Model?

The CSS Box Model describes how every HTML element is represented as a rectangular box.

Every element consists of four layers:

1. Content
2. Padding
3. Border
4. Margin

Understanding the Box Model helps us control element dimensions and spacing.

## 2. Understanding the Four Layers

### A. Content

Content is the actual text, image, or other material inside an element.

Example:

```css
.card {
    width: 300px;
    height: 200px;
}
```

Here, width and height define the content dimensions under the default `content-box` model.

### B. Padding

Padding is the space between the content and the border.

```css
.card {
    padding: 20px;
}
```

This creates 20px of internal space on all four sides.

### C. Border

Border is the boundary around the padding and content.

```css
.card {
    border: 2px solid white;
}
```

### D. Margin

Margin is the space outside an element's border.

```css
.card {
    margin: 20px;
}
```

It creates external spacing around the element.

## 3. Box Model Structure

```text
+----------------------------------+
|             MARGIN               |
|   +--------------------------+   |
|   |         BORDER           |   |
|   |   +------------------+   |   |
|   |   |     PADDING      |   |   |
|   |   |  +------------+  |   |   |
|   |   |  |  CONTENT   |  |   |   |
|   |   |  +------------+  |   |   |
|   |   +------------------+   |   |
|   +--------------------------+   |
+----------------------------------+
```

Remember:

- Content = Actual element content.
- Padding = Space inside the border.
- Border = Element boundary.
- Margin = Space outside the border.

## 4. Padding vs Margin

Both properties create space, but they work differently.

| Padding | Margin |
|---|---|
| Space inside the border | Space outside the border |
| Increases the space around content | Separates an element from other elements |
| Background extends into padding | Background does not extend into margin |

Example:

```css
.card {
    padding: 20px;
    margin: 30px;
}
```

Here:

- `padding: 20px` creates internal space.
- `margin: 30px` creates external space.

## 5. Different Ways to Set Padding and Margin

### All Four Sides

```css
.box {
    padding: 20px;
    margin: 10px;
}
```

### Top and Bottom / Left and Right

```css
.box {
    padding: 10px 20px;
}
```

Meaning:

- Top and Bottom = 10px
- Left and Right = 20px

### Individual Sides

```css
.box {
    margin-top: 10px;
    margin-bottom: 20px;
    margin-left: 15px;
    margin-right: 15px;
}
```

Padding also supports individual sides:

```css
.box {
    padding-top: 10px;
    padding-bottom: 20px;
}
```

## 6. What is box-sizing?

The `box-sizing` property controls how the browser calculates an element's total width and height.

There are two important values:

- `content-box`
- `border-box`

### A. content-box

This is the default CSS behavior.

The declared width applies only to the content.

Example:

```css
.box {
    width: 300px;
    padding: 20px;
    border: 5px solid white;
}
```

Total width:

```text
Content = 300px
Left Padding = 20px
Right Padding = 20px
Left Border = 5px
Right Border = 5px

Total = 350px
```

### B. border-box

With `border-box`, the declared width includes content, padding, and border.

```css
.box {
    width: 300px;
    padding: 20px;
    border: 5px solid white;
    box-sizing: border-box;
}
```

Total width remains 300px.

The browser adjusts the available content width to fit inside the declared dimensions.

## 7. Why Do We Use box-sizing: border-box?

In real applications, predictable dimensions are important.

Without `border-box`, adding padding and borders increases the total size beyond the declared width.

Using `border-box` makes layouts easier to calculate and maintain.

Common practice:

```css
* {
    box-sizing: border-box;
}
```

This applies the rule to every element.

We already use this in CineList's `index.css`.

## 8. Width and Height

CSS provides properties to control element dimensions.

```css
.card {
    width: 300px;
    height: 200px;
}
```

Other useful properties:

```css
.card {
    min-width: 200px;
    max-width: 400px;
    min-height: 100px;
    max-height: 300px;
}
```

- `width` – Preferred width.
- `height` – Preferred height.
- `min-width` – Minimum allowed width.
- `max-width` – Maximum allowed width.
- `min-height` – Minimum allowed height.
- `max-height` – Maximum allowed height.

## 9. CSS Units

CSS supports different units for dimensions and spacing.

| Unit | Meaning | Example |
|---|---|---|
| px | Fixed CSS pixel unit | `padding: 20px` |
| % | Relative to a relevant parent dimension | `width: 80%` |
| rem | Relative to the root element's font size | `font-size: 1.5rem` |
| em | Relative to the relevant element's font size | `padding: 1em` |
| vw | Percentage of viewport width | `width: 50vw` |
| vh | Percentage of viewport height | `height: 50vh` |

### px

Useful for precise spacing and borders.

```css
.card {
    padding: 20px;
}
```

### rem

Useful for scalable typography and spacing.

```css
.title {
    font-size: 2rem;
}
```

If the root font size is 16px, `2rem` equals 32px.

### %

Useful for relative dimensions.

```css
.container {
    width: 80%;
}
```

## 10. CSS Spacing in CineList

We have already used spacing properties in several components.

### A. Navbar

```css
.navbar {
    padding: 20px 40px;
}
```

This creates:

- 20px top and bottom padding.
- 40px left and right padding.

### B. Hero Section

```css
.hero {
    padding: 80px 40px;
}
```

This gives the Hero Section internal spacing.

### C. Movie Card

```css
.movie-info {
    padding: 15px;
}
```

This creates space between the movie details and the card boundary.

### D. Movie List

```css
.movie-list {
    gap: 24px;
}
```

This creates space between grid items. `gap` is a layout property, not a part of the Box Model itself.

## 11. Common Mistakes

| Mistake | Correct understanding |
|---|---|
| Confusing padding with margin | Padding is inside; margin is outside |
| Forgetting the default `content-box` behavior | Extra padding and border increase total dimensions |
| Ignoring `box-sizing` | Use `border-box` for predictable sizing |
| Using fixed widths everywhere | Consider responsive dimensions and constraints |
| Assuming `%` always means viewport percentage | It is generally relative to the relevant containing block |

## 12. Interview Questions

1. What is the CSS Box Model?
2. Explain Content, Padding, Border, and Margin.
3. What is the difference between Padding and Margin?
4. What is `box-sizing`?
5. What is the difference between `content-box` and `border-box`?
6. Why do developers commonly use `box-sizing: border-box`?
7. What is the difference between `px`, `%`, `em`, and `rem`?
8. What is the purpose of `min-width` and `max-width`?
9. Does padding increase the total width under `content-box`?
10. How would you add internal and external spacing to a card?

## 13. CineList Practical Implementation

CSS concepts used:

- Content, Padding, Border, Margin.
- `padding` and `margin`.
- `box-sizing`.
- `width` and `height`.
- `min-width` and `max-width`.
- CSS units: px, %, rem, em.
- Layout spacing using `gap`.

Practical usage:

- Navbar spacing.
- Hero Section spacing.
- Movie Card internal spacing.
- Search Bar dimensions.
- Movie List spacing.

---

**Status:** Documented and used in the project

**Project:** CineList

**Category:** Frontend – CSS Box Model and Spacing