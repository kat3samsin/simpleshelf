# SimpleShelf

[![npm version](https://badgen.net/npm/v/simpleshelf)](https://www.npmjs.com/package/simpleshelf)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A beautiful 3D bookshelf component with cover peek on hover. Perfect for showcasing your reading list on your personal site.

**[Demo](https://www.katrinatantay.com/library/)**
![alt text](demo.gif 'SimpleShelf Demo')

## Features

- 3D book spines with cover peek on hover
- Automatic book sizing based on page count
- Reading progress indicators
- Book covers from Open Library API
- Built-in loading state with fun messages
- Optional modal for book details
- Zero dependencies
- TypeScript support
- Random tilt, spacing, and colors (no manual configuration needed!)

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

Just provide a simple array of books - that's it! Tilt, spacing, and colors are automatically randomized if not provided.

### Minimal Example

```javascript
import SimpleShelf from 'simpleshelf';
import 'simpleshelf/dist/simpleshelf.css';

const books = [
  { title: 'Project Hail Mary', author: 'Andy Weir', isbn: '9780593135204' },
  { title: 'Dark Matter', author: 'Blake Crouch', isbn: '9781101904220' },
  { title: 'The Passage', author: 'Justin Cronin', isbn: '9780345504968' }
];

const container = document.getElementById('bookshelf');
const shelf = SimpleShelf.createShelf(books);
container.appendChild(shelf);
```

### Front-facing cover display

Pass `layout: 'display'` to show the books face out on a ledge. Use an ISBN for an Open Library cover or provide your own image with `coverUrl`. The shelf shows the title when a cover is unavailable.

```javascript
const display = SimpleShelf.createShelf(books, {
  layout: 'display',
  align: 'center',
  onBookClick: (book) => modal.open(book) // Your initialized book modal
});
document.getElementById('featured-books').append(display);
```

### With More Details

```javascript
const books = [
  {
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    isbn: '9780593135204',
    pages: 496,
    color: '#1C1C1C',
    progress: 75,
    status: 'Reading'
  },
  {
    title: 'Dark Matter',
    author: 'Blake Crouch',
    isbn: '9781101904220',
    pages: 342,
    color: '#0D1B2A',
    progress: 100,
    status: 'Finished'
  }
];

const shelf = SimpleShelf.createShelf(books, {
  showProgress: true,
  onBookClick: (book) => console.log('Clicked:', book.title)
});
```

### HTML + Script Tag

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
    <div id="bookshelf"></div>

    <script src="https://unpkg.com/simpleshelf/dist/simpleshelf.js"></script>
    <script>
      const books = [
        {
          title: 'Project Hail Mary',
          author: 'Andy Weir',
          isbn: '9780593135204'
        },
        { title: 'Dark Matter', author: 'Blake Crouch', isbn: '9781101904220' }
      ];

      const container = document.getElementById('bookshelf');
      const shelf = SimpleShelf.default.createShelf(books);
      container.appendChild(shelf);
    </script>
  </body>
</html>
```

## Book Properties

| Property   | Type   | Required | Description                                 |
| ---------- | ------ | -------- | ------------------------------------------- |
| `title`    | string | Yes      | Book title                                  |
| `author`   | string |          | Author name                                 |
| `isbn`     | string |          | ISBN (fetches cover from Open Library)      |
| `pages`    | number |          | Page count (affects book size, default 300) |
| `color`    | string |          | Spine color (hex, random if not provided)   |
| `progress` | number |          | Reading progress 0-100                      |
| `status`   | string |          | Status text (e.g., "Reading", "TBR")        |
| `url`      | string |          | URL to open when book is clicked            |

**Note:** `tilt` and `gap` are automatically randomized - no need to specify them!

## API

### `createShelf(books, options)`

Creates a shelf element with books.

```typescript
const shelf = SimpleShelf.createShelf(books, {
  align: 'left', // 'left' | 'center' | 'right'
  showProgress: true, // Show reading progress bars
  onBookClick: (book, element) => {} // Click handler
});
```

### `createBook(book, options)`

Creates a single book element.

```typescript
const bookEl = SimpleShelf.createBook(
  {
    title: 'My Book',
    isbn: '1234567890'
  },
  {
    showProgress: true,
    onClick: (book, element) => {}
  }
);
```

### `normalizeBook(input)` / `normalizeBooks(inputs)`

Convert minimal book input(s) into full book objects with all properties filled in.

```typescript
const fullBook = SimpleShelf.normalizeBook({ title: 'My Book' });
// Returns: { title: 'My Book', author: '', isbn: '', pages: 300, color: '#...', tilt: 2, gap: 28, ... }
```

### `initLoadingState(wrapperId, loadingId)`

Shows a loading message while book covers are loading from Open Library.

```html
<div id="bookshelf-wrapper" class="simpleshelf-wrapper--loading">
  <div id="bookshelf"></div>
</div>
<div id="bookshelf-loading" class="simpleshelf-loading">
  <span class="simpleshelf-loading__text"></span>
</div>

<script>
  // After creating your shelf...
  SimpleShelf.initLoadingState('bookshelf-wrapper', 'bookshelf-loading');
</script>
```

### `initModal(modalId)`

Initialize a modal for displaying book details on click.

```typescript
const modal = SimpleShelf.initModal('book-modal');

const shelf = SimpleShelf.createShelf(books, {
  onBookClick: (book) => modal?.open(book)
});

// Later: modal?.close() to close programmatically
```

### Helper Functions

```typescript
SimpleShelf.getThickness(pages); // Calculate book width from pages
SimpleShelf.getHeight(pages); // Calculate book height from pages
SimpleShelf.muteColor(hex); // Desaturate a color
SimpleShelf.getTextColor(bg); // Get contrasting text color
SimpleShelf.isLightColor(hex); // Check if color needs dark text
SimpleShelf.getRandomLoadingMessage(); // Get a random book-themed loading message
```

## TypeScript

Full TypeScript support included:

```typescript
import SimpleShelf, {
  BookInput,
  Book,
  ShelfOptions,
  BookOptions,
  ModalController
} from 'simpleshelf';

const books: BookInput[] = [{ title: 'My Book', isbn: '1234567890' }];

const modal: ModalController | null = SimpleShelf.initModal('book-modal');

const options: ShelfOptions = {
  showProgress: true,
  onBookClick: (book: Book) => modal?.open(book)
};

const shelf = SimpleShelf.createShelf(books, options);
```

## CSS Customization

Override CSS variables:

```css
:root {
  --shelf-accent: #d97757;
  --shelf-bg: #f0eee9;
  --shelf-text: #1a1a1a;
}
```

## License

MIT - [Katrina Tantay](https://katrinatantay.com)
