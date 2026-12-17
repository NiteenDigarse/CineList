# 01 – CSS Flexbox

## 1. What is Flexbox?

Flexbox (Flexible Box Layout) is a CSS layout system used to arrange elements inside a container.

It helps us:

- Arrange elements in rows or columns.
- Align elements horizontally and vertically.
- Distribute available space.
- Control gaps between elements.
- Build responsive layouts.

Example: A navigation bar containing a logo on the left and navigation links on the right.

## 2. Understanding Flex Container and Flex Items

Flexbox works with two important concepts:

**Flex Container:** The parent element on which we apply `display: flex`.

**Flex Items:** The direct child elements inside the flex container.

Example:

```html
<div class="container">
    <div>Item 1</div>
    <div>Item 2</div>
    <div>Item 3</div>
</div>
```

CSS:

```css
.container {
    display: flex;
}
```

Here:

- `.container` is the Flex Container.
- The three child `div` elements are Flex Items.

## 3. display: flex

The `display: flex` property activates Flexbox on an element.

```css
.container {
    display: flex;
}
```

By default, direct children are arranged horizontally in a row.

Without Flexbox, block-level elements generally appear one below another.

With Flexbox, they can appear side by side.

## 4. flex-direction

The `flex-direction` property controls the direction of Flex Items.

There are four main values:

| Value | Description |
|---|---|
| row | Items arranged horizontally, left to right |
| row-reverse | Items arranged horizontally in reverse order |
| column | Items arranged vertically, top to bottom |
| column-reverse | Items arranged vertically in reverse order |

Example:

```css
.container {
    display: flex;
    flex-direction: row;
}
```

For vertical arrangement:

```css
.container {
    display: flex;
    flex-direction: column;
}
```

## 5. justify-content

`justify-content` controls how Flex Items are distributed along the Main Axis.

Common values:

| Value | Description |
|---|---|
| flex-start | Items at the beginning |
| flex-end | Items at the end |
| center | Items in the center |
| space-between | Equal space between items |
| space-around | Space around each item |
| space-evenly | Equal spacing between items and container edges |

Example:

```css
.container {
    display: flex;
    justify-content: space-between;
}
```

This places the first item at the start and the last item at the end, distributing the remaining space between them.

## 6. align-items

`align-items` controls alignment along the Cross Axis.

Common values:

| Value | Description |
|---|---|
| stretch | Items stretch across the cross axis when applicable |
| flex-start | Items align at the cross-axis start |
| flex-end | Items align at the cross-axis end |
| center | Items align in the center |
| baseline | Items align according to their text baselines |

Example:

```css
.container {
    display: flex;
    align-items: center;
}
```

This is commonly used to vertically center items in a horizontal row.

## 7. Main Axis and Cross Axis

Understanding these two axes is essential for Flexbox.

- **Main Axis:** Direction in which Flex Items are arranged.
- **Cross Axis:** Direction perpendicular to the Main Axis.

When:

```css
flex-direction: row;
```

- Main Axis = Horizontal
- Cross Axis = Vertical

When:

```css
flex-direction: column;
```

- Main Axis = Vertical
- Cross Axis = Horizontal

Remember: `justify-content` works along the Main Axis, while `align-items` works along the Cross Axis.

## 8. gap

The `gap` property creates space between Flex Items.

Example:

```css
.container {
    display: flex;
    gap: 20px;
}
```

This creates a 20px gap between adjacent items.

We can also control row and column gaps separately:

```css
.container {
    display: flex;
    column-gap: 20px;
    row-gap: 10px;
}
```

## 9. flex-wrap

By default, Flex Items try to remain on one line.

`flex-wrap` controls whether items can move onto another line.

Common values:

| Value | Description |
|---|---|
| nowrap | Keep items on one line |
| wrap | Allow items to move onto multiple lines |
| wrap-reverse | Wrap items in reverse cross-axis order |

Example:

```css
.container {
    display: flex;
    flex-wrap: wrap;
}
```

This is useful when building responsive layouts.

## 10. flex property

The `flex` property controls how a Flex Item grows or shrinks relative to other items.

Example:

```css
.search-input {
    flex: 1;
}
```

`flex: 1` is a common shorthand that allows the item to grow and share available space.

In a search bar, this allows the input field to take the remaining space while the button keeps its required width.

## 11. Flexbox in CineList

We have used Flexbox in two places.

### A. Navbar

```css
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
```

Explanation:

- `display: flex` – Places the logo and navigation section in a row.
- `justify-content: space-between` – Places the logo on the left and links on the right.
- `align-items: center` – Vertically aligns both sections.

### B. Navigation Links

```css
.nav-links {
    display: flex;
    gap: 25px;
}
```

Explanation:

- `display: flex` – Places navigation links horizontally.
- `gap: 25px` – Creates space between links.

### C. Search Form

```css
.search-form {
    display: flex;
    justify-content: center;
    gap: 12px;
}
```

Explanation:

- Places the input and button in a row.
- Centers them horizontally.
- Adds 12px space between them.

The input also uses:

```css
.search-input {
    flex: 1;
}
```

This allows it to grow and occupy available space, subject to its container and maximum width.

## 12. Common Mistakes

| Mistake | Correct understanding |
|---|---|
| Applying `display: flex` to the wrong element | Apply it to the parent whose direct children you want to arrange |
| Confusing `justify-content` and `align-items` | Remember Main Axis and Cross Axis |
| Expecting `gap` to add space outside the container | `gap` creates space between items |
| Using `flex-direction: column` but expecting a horizontal row | Column changes the Main Axis to vertical |
| Expecting items to wrap automatically | Set `flex-wrap: wrap` when needed |

## 13. Interview Questions

1. What is CSS Flexbox?
2. What is a Flex Container?
3. What are Flex Items?
4. What does `display: flex` do?
5. What is the difference between `flex-direction: row` and `column`?
6. What is the difference between `justify-content` and `align-items`?
7. Explain Main Axis and Cross Axis.
8. What is the purpose of `gap`?
9. What is `flex-wrap`?
10. What does `flex: 1` do?
11. Can Flexbox arrange elements both horizontally and vertically?
12. When would you use Flexbox instead of CSS Grid?

## 14. CineList Practical Implementation

CSS concepts used:

- `display: flex`
- `justify-content`
- `align-items`
- `flex-direction`
- `gap`
- `flex-wrap`
- `flex: 1`

Practical usage:

- Navbar layout.
- Logo and navigation alignment.
- Navigation link spacing.
- Search input and button alignment.

---

**Status:** Documented and used in the project

**Project:** CineList

**Category:** Frontend – CSS Layout