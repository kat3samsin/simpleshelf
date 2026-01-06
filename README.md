# SimpleShelf

A beautiful 3D bookshelf component with cover peek on hover. Perfect for showcasing your reading list on your personal site.

![SimpleShelf Demo](https://katrinatantay.com/shelf)

## Features

- 3D book spines with cover peek on hover
- Automatic book sizing based on page count
- Reading progress indicators
- Loading state with fun messages
- Book detail modal
- Dark mode support
- Fully responsive
- Zero dependencies

## Installation

```bash
npm install simpleshelf
```

## Quick Start

### HTML

```html
<!-- Include the CSS -->
<link rel="stylesheet" href="node_modules/simpleshelf/dist/simpleshelf.css">

<!-- Loading State -->
<div id="shelf-loading" class="simpleshelf-loading">
  <div class="simpleshelf-loading__spinner"></div>
  <p class="simpleshelf-loading__text">Loading shelf...</p>
</div>

<!-- Bookshelf -->
<div id="bookshelf" class="simpleshelf-wrapper simpleshelf-wrapper--loading">
  <div class="simpleshelf">
    <!-- Books will be added here -->
  </div>
</div>

<!-- Include the JS -->
<script src="node_modules/simpleshelf/dist/simpleshelf.js"></script>
```

### JavaScript

```javascript
import SimpleShelf from 'simpleshelf';
import 'simpleshelf/dist/simpleshelf.css';

// Define your books
const books = [
  {
    title: "Project Hail Mary",
    author: "Andy Weir",
    isbn: "9780593135204",
    pages: 496,
    color: "#1C1C1C",
    progress: 75,  // optional
    tilt: 2,       // optional, degrees of tilt
    gap: 30,       // optional, margin between books
  },
  {
    title: "Dark Matter",
    author: "Blake Crouch",
    isbn: "9781101904220",
    pages: 342,
    color: "#0D1B2A",
    tilt: -3,
    gap: 28,
  },
];

// Create and mount the shelf
const container = document.getElementById('bookshelf');
const shelf = SimpleShelf.createShelf(books, {
  align: 'left',      // 'left', 'center', or 'right'
  showProgress: true, // show reading progress bars
  onBookClick: (book, element) => {
    console.log('Clicked:', book.title);
  },
});
container.appendChild(shelf);

// Initialize loading state
SimpleShelf.initLoadingState('bookshelf', 'shelf-loading');
```

## API

### `createShelf(books, options)`

Creates a shelf element with books.

**Options:**
- `align` - Shelf alignment: `'left'`, `'center'`, or `'right'`
- `showProgress` - Show reading progress bars
- `onBookClick` - Callback when a book is clicked

### `createBook(book, options)`

Creates a single book element.

**Book object:**
- `title` - Book title (required)
- `author` - Book author
- `isbn` - ISBN for cover image from Open Library
- `pages` - Page count (affects book size)
- `color` - Spine color (hex)
- `progress` - Reading progress (0-100)
- `tilt` - Tilt angle in degrees
- `gap` - Right margin in pixels

### `initLoadingState(wrapperId, loadingId)`

Initializes loading state - hides shelf until images load.

### `initModal(modalId)`

Initializes modal functionality. Returns `{ open, close }` functions.

### Helper Functions

- `getThickness(pages)` - Calculate book thickness
- `getHeight(pages)` - Calculate book height
- `muteColor(hex)` - Desaturate a color
- `getTextColor(bgColor)` - Get contrasting text color
- `getRandomLoadingMessage()` - Get a random loading message

## CSS Customization

Override CSS custom properties to customize colors:

```css
:root {
  --shelf-accent: #D97757;
  --shelf-bg: #F0EEE9;
  --shelf-text: #1a1a1a;
  --shelf-text-secondary: #6b7280;
  --shelf-border: #d1d5db;
  --shelf-surface: #ffffff;
}
```

## CSS Classes

| Class | Description |
|-------|-------------|
| `.simpleshelf` | Main shelf container |
| `.simpleshelf--center` | Center-aligned shelf |
| `.simpleshelf--right` | Right-aligned shelf |
| `.simpleshelf__book` | Individual book |
| `.simpleshelf__spine` | Book spine |
| `.simpleshelf__cover` | Book cover image |
| `.simpleshelf__progress` | Progress bar container |

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge).

## License

MIT © [Katrina Tantay](https://katrinatantay.com)
