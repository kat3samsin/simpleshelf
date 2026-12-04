/**
 * SimpleShelf - A beautiful 3D bookshelf component
 * https://github.com/kat3samsin/simpleshelf
 */

// =============================================================================
// TYPES
// =============================================================================

/**
 * What you provide when adding a book.
 * Only title is required - everything else is optional!
 */
export interface BookInput {
  title: string;
  author?: string;
  isbn?: string;
  coverUrl?: string;
  pages?: number;
  color?: string;
  progress?: number;
  status?: string;
  url?: string;
}

/**
 * Internal book representation with all values populated
 */
export interface Book extends Required<Omit<BookInput, 'url' | 'coverUrl'>> {
  coverUrl?: string;
  tilt: number;
  gap: number;
  url?: string;
}

export interface ShelfOptions {
  layout?: 'spines' | 'display';
  align?: 'left' | 'center' | 'right';
  showProgress?: boolean;
  onBookClick?: (book: Book, element: HTMLElement) => void;
}

export interface BookOptions {
  showProgress?: boolean;
  onClick?: (book: Book, element: HTMLElement) => void;
}

// =============================================================================
// CONSTANTS
// =============================================================================

const LOADING_MESSAGES = [
  "Reading a good book...",
  "Organizing the shelves...",
  "Dusting off the covers...",
  "Finding the right page...",
  "Lost in a story...",
  "Brewing some coffee first...",
  "One more chapter...",
  "Adjusting the bookmarks...",
  "Alphabetizing by author...",
  "Just five more pages...",
];

const DEFAULT_COLORS = [
  '#1C1C1C', '#2F2F2F', '#4A5568', '#1a1a2e', '#0F1626',
  '#8B0000', '#4B0082', '#2F4F4F', '#5D3A3A', '#8B4513',
  '#1E3A5F', '#2D3748', '#5D4E37', '#708090', '#3D3D3D',
];

// =============================================================================
// HELPERS
// =============================================================================

/**
 * Calculate book thickness based on page count
 */
export function getThickness(pages: number, min = 30, max = 60): number {
  return Math.min(max, Math.max(min, Math.floor(pages / 15)));
}

/**
 * Calculate book height based on page count
 */
export function getHeight(pages: number, min = 140, max = 180): number {
  return Math.min(max, Math.max(min, 120 + Math.floor(pages / 8)));
}

/**
 * Mute/desaturate a hex color
 */
export function muteColor(hex: string, saturation = 0.5): string {
  const num = parseInt(hex.replace('#', ''), 16);
  let r = (num >> 16) & 255;
  let g = (num >> 8) & 255;
  let b = num & 255;
  const gray = (r + g + b) / 3;
  r = Math.round(r * saturation + gray * (1 - saturation));
  g = Math.round(g * saturation + gray * (1 - saturation));
  b = Math.round(b * saturation + gray * (1 - saturation));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

/**
 * Check if a color is light (needs dark text)
 */
export function isLightColor(hex: string): boolean {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5;
}

/**
 * Get appropriate text color for a background
 */
export function getTextColor(bgColor: string): string {
  return isLightColor(bgColor) ? '#1a1a1a' : '#ffffff';
}

/**
 * Get a random loading message
 */
export function getRandomLoadingMessage(): string {
  return LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)];
}

/**
 * Get a random color from defaults
 */
function getRandomColor(): string {
  return DEFAULT_COLORS[Math.floor(Math.random() * DEFAULT_COLORS.length)];
}

/**
 * Get random tilt (-4 to 4 degrees)
 */
function getRandomTilt(): number {
  return Math.floor(Math.random() * 9) - 4;
}

/**
 * Get random gap (25-35 pixels)
 */
function getRandomGap(): number {
  return 25 + Math.floor(Math.random() * 11);
}

// =============================================================================
// BOOK NORMALIZATION
// =============================================================================

/**
 * Normalize a book input into a full Book object.
 * Fills in defaults and random values for missing properties.
 */
export function normalizeBook(input: BookInput): Book {
  return {
    title: input.title,
    author: input.author || '',
    ...(input.coverUrl ? { coverUrl: input.coverUrl } : {}),
    isbn: input.isbn || '',
    pages: input.pages || 300,
    color: input.color || getRandomColor(),
    progress: input.progress || 0,
    status: input.status || '',
    tilt: getRandomTilt(),
    gap: getRandomGap(),
    url: input.url,
  };
}

/**
 * Normalize an array of book inputs
 */
export function normalizeBooks(inputs: BookInput[]): Book[] {
  return inputs.map(normalizeBook);
}

// =============================================================================
// DOM CREATION
// =============================================================================

/**
 * Create a book element
 */
export function createBook(input: BookInput, options: BookOptions = {}): HTMLElement {
  const { showProgress = false, onClick = null } = options;

  const book = normalizeBook(input);
  const thickness = getThickness(book.pages);
  const height = getHeight(book.pages);
  const spineColor = muteColor(book.color);
  const textColor = getTextColor(spineColor);

  const bookEl = document.createElement('div');
  bookEl.className = 'simpleshelf__book';
  bookEl.style.cssText = `--spine-width: ${thickness}px; height: ${height}px; margin-right: ${book.gap}px; --tilt: ${book.tilt}deg;`;

  if (book.title) bookEl.dataset.title = book.title;
  if (book.author) bookEl.dataset.author = book.author;
  if (book.isbn) bookEl.dataset.isbn = book.isbn;
  if (book.progress) bookEl.dataset.progress = String(book.progress);
  if (book.status) bookEl.dataset.status = book.status;

  const book3d = document.createElement('div');
  book3d.className = 'simpleshelf__book-3d';

  const spine = document.createElement('div');
  spine.className = 'simpleshelf__spine';
  spine.style.cssText = `background: ${spineColor}; color: ${textColor};`;

  const title = document.createElement('span');
  title.className = 'simpleshelf__title';
  title.textContent = book.title;
  spine.appendChild(title);

  if (showProgress && book.progress) {
    const progress = document.createElement('div');
    progress.className = 'simpleshelf__progress';
    const progressBar = document.createElement('div');
    progressBar.className = 'simpleshelf__progress-bar';
    progressBar.style.width = `${book.progress}%`;
    progress.appendChild(progressBar);
    spine.appendChild(progress);
  }

  book3d.appendChild(spine);

  if (book.coverUrl || book.isbn) {
    const cover = document.createElement('img');
    cover.className = 'simpleshelf__cover';
    cover.src = book.coverUrl || `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;
    cover.alt = book.title;
    cover.loading = 'lazy';
    cover.style.height = `${height}px`;
    cover.onerror = () => { cover.style.display = 'none'; };
    book3d.appendChild(cover);
  }

  bookEl.appendChild(book3d);

  if (onClick) {
    bookEl.style.cursor = 'pointer';
    bookEl.addEventListener('click', () => onClick(book, bookEl));
  }

  if (book.url) {
    bookEl.style.cursor = 'pointer';
    bookEl.addEventListener('click', () => {
      window.open(book.url, '_blank');
    });
  }

  return bookEl;
}

function createDisplayBook(input: BookInput, onClick: ShelfOptions['onBookClick']): HTMLElement {
  const book = normalizeBook(input);
  const face = document.createElement(book.url ? 'a' : onClick ? 'button' : 'div');
  face.className = 'simpleshelf__display-book';
  face.setAttribute('aria-label', [book.title, book.author].filter(Boolean).join(' by '));
  if (face instanceof HTMLButtonElement) face.type = 'button';
  if (face instanceof HTMLAnchorElement && book.url) {
    face.href = book.url;
    face.target = '_blank';
    face.rel = 'noopener';
  }
  if (onClick) face.addEventListener('click', () => onClick(book, face));
  face.append(document.createTextNode(book.title));
  if (book.coverUrl || book.isbn) {
    const image = document.createElement('img');
    image.alt = '';
    image.onerror = () => image.remove();
    image.onload = () => { if (image.naturalWidth < 2) image.remove(); };
    image.src = book.coverUrl || `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;
    face.append(image);
  }
  return face;
}

/**
 * Create a shelf with books
 */
export function createShelf(books: BookInput[], options: ShelfOptions = {}): HTMLElement {
  const { align = 'left', showProgress = false, onBookClick } = options;

  const shelf = document.createElement('div');
  if (options.layout === 'display') {
    shelf.className = `simpleshelf--display simpleshelf--${align}`;
    books.forEach(book => shelf.append(createDisplayBook(book, onBookClick)));
    return shelf;
  }
  shelf.className = `simpleshelf simpleshelf--${align}`;

  books.forEach(bookInput => {
    const bookEl = createBook(bookInput, { showProgress, onClick: onBookClick });
    shelf.appendChild(bookEl);
  });

  return shelf;
}

// =============================================================================
// LOADING STATE
// =============================================================================

/**
 * Initialize loading state
 */
export function initLoadingState(wrapperId: string, loadingId: string): void {
  const wrapper = document.getElementById(wrapperId);
  const loading = document.getElementById(loadingId);

  if (!wrapper || !loading) return;

  const loadingText = loading?.querySelector('.simpleshelf-loading__text');
  if (loadingText) {
    loadingText.textContent = getRandomLoadingMessage();
  }

  const coverImages = wrapper.querySelectorAll<HTMLImageElement>('.simpleshelf__cover');
  let loadedCount = 0;
  const totalImages = coverImages.length;

  function showShelf() {
    loading!.classList.add('simpleshelf-loading--hidden');
    wrapper!.classList.remove('simpleshelf-wrapper--loading');
    wrapper!.classList.add('simpleshelf-wrapper--ready');
  }

  function checkAllLoaded() {
    loadedCount++;
    if (loadedCount >= totalImages) {
      showShelf();
    }
  }

  if (totalImages === 0) {
    showShelf();
    return;
  }

  coverImages.forEach(img => {
    if (img.complete) {
      checkAllLoaded();
    } else {
      img.addEventListener('load', checkAllLoaded);
      img.addEventListener('error', checkAllLoaded);
    }
  });

  setTimeout(() => {
    if (!wrapper.classList.contains('simpleshelf-wrapper--ready')) {
      showShelf();
    }
  }, 5000);
}

// =============================================================================
// MODAL
// =============================================================================

export interface ModalController {
  open: (book: Book) => void;
  close: () => void;
}

/**
 * Initialize modal functionality
 */
export function initModal(modalId: string): ModalController | null {
  const modal = document.getElementById(modalId);
  if (!modal) return null;

  const backdrop = modal.querySelector('.simpleshelf-modal__backdrop');
  const closeBtn = modal.querySelector('.simpleshelf-modal__close');
  const titleEl = modal.querySelector('.simpleshelf-modal__title');
  const authorEl = modal.querySelector('.simpleshelf-modal__author');
  const statusEl = modal.querySelector('.simpleshelf-modal__status');
  const imgEl = modal.querySelector<HTMLImageElement>('.simpleshelf-modal__cover img');

  function open(book: Book) {
    if (titleEl) titleEl.textContent = book.title;
    if (authorEl) authorEl.textContent = `by ${book.author}`;
    if (statusEl) statusEl.textContent = book.status || '';
    if (imgEl && (book.coverUrl || book.isbn)) {
      imgEl.src = book.coverUrl || `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;
      imgEl.alt = book.title;
    }
    modal!.classList.remove('simpleshelf-modal--hidden');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    modal!.classList.add('simpleshelf-modal--hidden');
    document.body.style.overflow = '';
  }

  backdrop?.addEventListener('click', close);
  closeBtn?.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  return { open, close };
}

// =============================================================================
// DEFAULT EXPORT
// =============================================================================

const SimpleShelf = {
  // Core functions
  createBook,
  createShelf,
  normalizeBook,
  normalizeBooks,

  // UI helpers
  initLoadingState,
  initModal,

  // Utility functions
  getThickness,
  getHeight,
  muteColor,
  isLightColor,
  getTextColor,
  getRandomLoadingMessage,
};

export default SimpleShelf;
