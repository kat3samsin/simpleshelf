
(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.SimpleShelf = factory());
})(this, (function () { 'use strict';

/**
 * SimpleShelf - A beautiful 3D bookshelf component
 * https://github.com/kat3samsin/simpleshelf
 */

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

/**
 * Helper to calculate book thickness based on page count
 */
function getThickness(pages, min = 30, max = 60) {
  return Math.min(max, Math.max(min, Math.floor(pages / 15)));
}

/**
 * Helper to calculate book height based on page count
 */
function getHeight(pages, min = 140, max = 180) {
  return Math.min(max, Math.max(min, 120 + Math.floor(pages / 8)));
}

/**
 * Mute/desaturate a hex color
 */
function muteColor(hex, saturation = 0.5) {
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
function isLightColor(hex) {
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
function getTextColor(bgColor) {
  return isLightColor(bgColor) ? '#1a1a1a' : '#ffffff';
}

/**
 * Get a random loading message
 */
function getRandomLoadingMessage() {
  return LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)];
}

/**
 * Create a book element
 */
function createBook(book, options = {}) {
  const {
    showProgress = false,
    onClick = null,
  } = options;

  const thickness = getThickness(book.pages);
  const height = getHeight(book.pages);
  const spineColor = muteColor(book.color);
  const textColor = getTextColor(spineColor);
  const tilt = book.tilt || 0;
  const gap = book.gap || 30;

  const bookEl = document.createElement('div');
  bookEl.className = 'simpleshelf__book';
  bookEl.style.cssText = `width: ${thickness}px; height: ${height}px; margin-right: ${gap}px; --tilt: ${tilt}deg;`;

  if (book.title) bookEl.dataset.title = book.title;
  if (book.author) bookEl.dataset.author = book.author;
  if (book.isbn) bookEl.dataset.isbn = book.isbn;
  if (book.progress) bookEl.dataset.progress = book.progress;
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

  if (book.isbn) {
    const cover = document.createElement('img');
    cover.className = 'simpleshelf__cover';
    cover.src = `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;
    cover.alt = book.title;
    cover.loading = 'lazy';
    book3d.appendChild(cover);
  }

  bookEl.appendChild(book3d);

  if (onClick) {
    bookEl.addEventListener('click', () => onClick(book, bookEl));
  }

  return bookEl;
}

/**
 * Create a shelf with books
 */
function createShelf(books, options = {}) {
  const {
    align = 'left',
    showProgress = false,
    onBookClick = null,
  } = options;

  const shelf = document.createElement('div');
  shelf.className = `simpleshelf simpleshelf--${align}`;

  books.forEach(book => {
    const bookEl = createBook(book, { showProgress, onClick: onBookClick });
    shelf.appendChild(bookEl);
  });

  return shelf;
}

/**
 * Initialize loading state
 */
function initLoadingState(wrapperId, loadingId) {
  const wrapper = document.getElementById(wrapperId);
  const loading = document.getElementById(loadingId);

  if (!wrapper || !loading) return;

  // Set random loading message
  const loadingText = loading.querySelector('.simpleshelf-loading__text');
  if (loadingText) {
    loadingText.textContent = getRandomLoadingMessage();
  }

  // Wait for all cover images to load
  const coverImages = wrapper.querySelectorAll('.simpleshelf__cover');
  let loadedCount = 0;
  const totalImages = coverImages.length;

  function showShelf() {
    loading.classList.add('simpleshelf-loading--hidden');
    wrapper.classList.remove('simpleshelf-wrapper--loading');
    wrapper.classList.add('simpleshelf-wrapper--ready');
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

  // Fallback timeout
  setTimeout(() => {
    if (!wrapper.classList.contains('simpleshelf-wrapper--ready')) {
      showShelf();
    }
  }, 5000);
}

/**
 * Initialize modal functionality
 */
function initModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return null;

  const backdrop = modal.querySelector('.simpleshelf-modal__backdrop');
  const closeBtn = modal.querySelector('.simpleshelf-modal__close');
  const titleEl = modal.querySelector('.simpleshelf-modal__title');
  const authorEl = modal.querySelector('.simpleshelf-modal__author');
  const statusEl = modal.querySelector('.simpleshelf-modal__status');
  const imgEl = modal.querySelector('.simpleshelf-modal__cover img');

  function open(book) {
    if (titleEl) titleEl.textContent = book.title;
    if (authorEl) authorEl.textContent = `by ${book.author}`;
    if (statusEl) statusEl.textContent = book.status || '';
    if (imgEl && book.isbn) {
      imgEl.src = `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;
      imgEl.alt = book.title;
    }
    modal.classList.remove('simpleshelf-modal--hidden');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    modal.classList.add('simpleshelf-modal--hidden');
    document.body.style.overflow = '';
  }

  backdrop?.addEventListener('click', close);
  closeBtn?.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  return { open, close };
}

// Default export
default {
  createBook,
  createShelf,
  initLoadingState,
  initModal,
  getThickness,
  getHeight,
  muteColor,
  isLightColor,
  getTextColor,
  getRandomLoadingMessage,
};


const SimpleShelf = {
  createBook,
  createShelf,
  initLoadingState,
  initModal,
  getThickness,
  getHeight,
  muteColor,
  isLightColor,
  getTextColor,
  getRandomLoadingMessage,
};

return SimpleShelf;

}));
