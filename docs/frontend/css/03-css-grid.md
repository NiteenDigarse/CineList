# 03 – CSS Grid Layout

## 1. What is CSS Grid?

CSS Grid is a CSS layout system used to arrange elements into rows and columns.

It is especially useful for creating two-dimensional layouts.

Examples:

- Movie galleries
- Product listings
- Image galleries
- Dashboard layouts
- Website page layouts

In CineList, we use CSS Grid to display movie cards.

## 2. Grid Container and Grid Items

CSS Grid has two important concepts:

**Grid Container:** The parent element on which we apply `display: grid`.

**Grid Items:** The direct child elements inside the Grid Container.

Example:

```html
<div class="grid-container">
    <div>Item 1</div>
    <div>Item 2</div>
    <div>Item 3</div>
    <div>Item 4</div>
</div>
```

CSS:

```css
.grid-container {
    display: grid;
}
```

Here:

- `.grid-container` is the Grid Container.
- Its four direct children are Grid Items.

## 3. display: grid

The `display: grid` property activates CSS Grid on an element.

```css
.container {
    display: grid;
}
```

By itself, this creates a grid layout, but we usually define columns or rows to control its structure.

## 4. grid-template-columns

The `grid-template-columns` property defines the columns of a grid.

Example:

```css
.container {
    display: grid;
    grid-template-columns: 200px 200px 200px;
}
```

This creates three columns, each 200px wide.

We can also use different widths:

```css
.container {
    display: grid;
    grid-template-columns: 200px 300px 150px;
}
```

## 5. The fr Unit

`fr` means a fraction of the available space in the grid container.

Example:

```css
.container {
    display: grid;
    grid-template-columns: 1fr 1fr;
}
```

This creates two equal-width columns.

Another example:

```css
.container {
    display: grid;
    grid-template-columns: 1fr 2fr;
}
```

The second column receives twice the available space of the first column.

## 6. repeat() Function

The `repeat()` function avoids writing the same column definition multiple times.

Without repeat:

```css
.container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
}
```

Using repeat:

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
}
```

Both create three equal-width columns.

## 7. grid-template-rows

The `grid-template-rows` property defines the height of grid rows.

Example:

```css
.container {
    display: grid;
    grid-template-rows: 100px 200px;
}
```

This defines two rows:

- First row: 100px
- Second row: 200px

## 8. gap in CSS Grid

The `gap` property creates space between grid rows and columns.

Example:

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}
```

We can also define gaps separately:

```css
.container {
    display: grid;
    column-gap: 20px;
    row-gap: 30px;
}
```

## 9. minmax() Function

The `minmax()` function defines a minimum and maximum size for a grid track.

Syntax:

```css
minmax(minimum, maximum)
```

Example:

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, minmax(200px, 1fr));
}
```

Each column:

- Cannot become narrower than 200px.
- Can grow to share available space.

This is useful for flexible layouts.

## 10. auto-fit and auto-fill

Both keywords work with repeat() to create flexible grid tracks.

Example:

```css
.container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 24px;
}
```

### auto-fit

- Creates as many columns as can fit.
- Collapses empty tracks when possible.
- Allows existing items to expand into available space.

### auto-fill

- Creates as many tracks as can fit.
- Preserves empty tracks when space is available.

For many responsive card layouts, `auto-fit` is a convenient choice.

## 11. Grid Alignment

CSS Grid provides properties to control alignment.

### justify-items

Controls alignment of grid items along the inline axis inside their grid areas.

```css
.container {
    display: grid;
    justify-items: center;
}
```

### align-items

Controls alignment of grid items along the block axis inside their grid areas.

```css
.container {
    display: grid;
    align-items: center;
}
```

### place-items

A shorthand for `align-items` and `justify-items`.

```css
.container {
    display: grid;
    place-items: center;
}
```

## 12. Grid vs Flexbox

Both are useful CSS layout systems, but their main purposes differ.

| Flexbox | CSS Grid |
|---|---|
| Primarily one-dimensional | Two-dimensional |
| Works along a row or column | Works with rows and columns together |
| Useful for navigation bars | Useful for card galleries |
| Useful for aligning items in a component | Useful for defining page and section layouts |

Examples in CineList:

- Navbar → Flexbox
- Search Form → Flexbox
- Movie Card Gallery → CSS Grid

## 13. CSS Grid in CineList

Our Popular Movies section uses:

```css
.movie-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 24px;
}
```

### Understanding the Code

**1. display: grid**

Activates CSS Grid.

**2. repeat()**

Repeats the column definition.

**3. auto-fit**

Fits as many columns as possible into the available space.

**4. minmax(220px, 1fr)**

Each column has a minimum width of 220px and can grow to share available space.

**5. gap: 24px**

Creates spacing between movie cards.

### Result

- Wide screen → Multiple movie cards per row.
- Narrow screen → Fewer cards per row.
- Very narrow screen → Cards move into fewer columns as space decreases.

The layout adjusts based on available width without manually defining every screen size.

## 14. Common Mistakes

| Mistake | Correct understanding |
|---|---|
| Forgetting `display: grid` | Activate Grid on the parent container |
| Confusing Grid Container and Grid Items | Only direct children become Grid Items |
| Using `fr` like a fixed pixel value | `fr` represents a fraction of available space |
| Forgetting the `minmax()` minimum | It controls the minimum track size |
| Confusing `auto-fit` and `auto-fill` | Understand how empty tracks are treated |
| Using Grid for every small layout | Flexbox may be simpler for one-dimensional layouts |

## 15. Interview Questions

1. What is CSS Grid?
2. What is a Grid Container?
3. What are Grid Items?
4. What does `display: grid` do?
5. What is `grid-template-columns`?
6. What is the `fr` unit?
7. What is the purpose of `repeat()`?
8. What does `minmax()` do?
9. What is the difference between `auto-fit` and `auto-fill`?
10. What is the difference between CSS Grid and Flexbox?
11. What is the purpose of `gap`?
12. How would you create a responsive movie card gallery using CSS Grid?

## 16. CineList Practical Implementation

CSS concepts used:

- `display: grid`
- `grid-template-columns`
- `grid-template-rows`
- `fr` unit
- `repeat()`
- `minmax()`
- `auto-fit`
- `auto-fill`
- `gap`
- Grid alignment

Practical usage:

- Popular Movies section.
- Responsive movie card gallery.
- Automatic column adjustment.
- Consistent spacing between movie cards.

---

**Status:** Documented and used in the project

**Project:** CineList

**Category:** Frontend – CSS Grid Layout