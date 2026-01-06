# SimpleShelf

[![npm version](https://img.shields.io/npm/v/simpleshelf.svg)](https://www.npmjs.com/package/simpleshelf)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A beautiful 3D bookshelf component with cover peek on hover. Perfect for showcasing your reading list on your personal site.

**[Demo](https://katrinatantay.com/shelf)**

## Features

- 3D book spines with cover peek on hover
- Automatic book sizing based on page count
- Reading progress indicators
- Loading state with fun messages
- Book covers from Open Library API
- Dark mode support
- Fully responsive
- Zero dependencies

## Installation

```bash
npm install simpleshelf
```

Or via CDN:

```html
<link
  rel="stylesheet"
  href="https://unpkg.com/simpleshelf/dist/simpleshelf.css"
/>
<script src="https://unpkg.com/simpleshelf/dist/simpleshelf.js"></script>
```

## Quick Start

### Using ES Modules

```javascript
import SimpleShelf from 'simpleshelf';
import 'simpleshelf/dist/simpleshelf.css';

const books = [
  {
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    isbn: '9780593135204',
    pages: 496,
    color: '#1C1C1C',
    progress: 75,
    tilt: 2,
    gap: 30
  },
  {
    title: 'Dark Matter',
    author: 'Blake Crouch',
    isbn: '9781101904220',
    pages: 342,
    color: '#0D1B2A',
    tilt: -3,
    gap: 28
  }
];

const container = document.getElementById('bookshelf');
const shelf = SimpleShelf.createShelf(books, {
  align: 'left',
  showProgress: true,
  onBookClick: (book) => console.log('Clicked:', book.title)
});
container.appendChild(shelf);
```

### Using HTML + Script Tag

```html
<!DOCTYPE html>
<html>
  <head>
    <link
      rel="stylesheet"
      href="https://unpkg.com/simpleshelf/dist/simpleshelf.css"
    />
  </head>
  <body>
    <div id="shelf-loading" class="simpleshelf-loading">
      <div class="simpleshelf-loading__spinner"></div>
      <p class="simpleshelf-loading__text">Loading shelf...</p>
    </div>

    <div
      id="bookshelf"
      class="simpleshelf-wrapper simpleshelf-wrapper--loading"
    ></div>

    <script src="https://unpkg.com/simpleshelf/dist/simpleshelf.js"></script>
    <script>
      const books = [
        {
          title: 'Project Hail Mary',
          author: 'Andy Weir',
          isbn: '9780593135204',
          pages: 496,
          color: '#1C1C1C',
          tilt: 2,
          gap: 30
        },
        {
          title: 'Dark Matter',
          author: 'Blake Crouch',
          isbn: '9781101904220',
          pages: 342,
          color: '#0D1B2A',
          tilt: -3,
          gap: 28
        }
      ];

      const container = document.getElementById('bookshelf');
      const shelf = SimpleShelf.createShelf(books, { showProgress: true });
      container.appendChild(shelf);

      SimpleShelf.initLoadingState('bookshelf', 'shelf-loading');
    </script>
  </body>
</html>
```

## Book Object

| Property   | Type   | Required | Description                            |
| ---------- | ------ | -------- | -------------------------------------- |
| `title`    | string | Yes      | Book title                             |
| `author`   | string |          | Author name                            |
| `isbn`     | string |          | ISBN (fetches cover from Open Library) |
| `pages`    | number | Yes      | Page count (affects book size)         |
| `color`    | string | Yes      | Spine color (hex)                      |
| `progress` | number |          | Reading progress 0-100                 |
| `tilt`     | number |          | Lean angle in degrees                  |
| `gap`      | number |          | Right margin in pixels                 |
| `status`   | string |          | Status text (e.g., "Reading", "TBR")   |

## API

### `createShelf(books, options)`

Creates a shelf element with books.

```javascript
const shelf = SimpleShelf.createShelf(books, {
  align: 'left', // 'left' | 'center' | 'right'
  showProgress: true, // Show reading progress bars
  onBookClick: (book, element) => {} // Click handler
});
```

### `createBook(book, options)`

Creates a single book element.

### `initLoadingState(wrapperId, loadingId)`

Shows loading spinner until covers load.

### `initModal(modalId)`

Enables modal popups. Returns `{ open, close }`.

### Helper Functions

```javascript
SimpleShelf.getThickness(pages); // Calculate book width
SimpleShelf.getHeight(pages); // Calculate book height
SimpleShelf.muteColor(hex); // Desaturate a color
SimpleShelf.getTextColor(bg); // Get contrasting text color
```

## Customization

Override CSS variables:

```css
:root {
  --shelf-accent: #d97757;
  --shelf-bg: #f0eee9;
  --shelf-text: #1a1a1a;
  --shelf-text-secondary: #6b7280;
  --shelf-border: #d1d5db;
}
```

## Browser Support

Chrome, Firefox, Safari, Edge (all modern browsers)

## License

MIT - [Katrina Tantay](https://katrinatantay.com)
