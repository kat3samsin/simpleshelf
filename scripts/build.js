const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'src');
const distDir = path.join(__dirname, '..', 'dist');

// Ensure dist directory exists
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy CSS
const css = fs.readFileSync(path.join(srcDir, 'styles', 'shelf.css'), 'utf8');
fs.writeFileSync(path.join(distDir, 'simpleshelf.css'), css);

// Read JS source
const js = fs.readFileSync(path.join(srcDir, 'js', 'shelf.js'), 'utf8');

// Create ESM version
fs.writeFileSync(path.join(distDir, 'simpleshelf.esm.js'), js);

// Create UMD version
const umdWrapper = `
(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.SimpleShelf = factory());
})(this, (function () { 'use strict';

${js.replace(/export /g, '').replace(/export default .*/, '')}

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
`;

fs.writeFileSync(path.join(distDir, 'simpleshelf.js'), umdWrapper);

// Create TypeScript declarations
const dts = `
declare module 'simpleshelf' {
  export interface Book {
    title: string;
    author?: string;
    isbn?: string;
    pages: number;
    color: string;
    progress?: number;
    status?: string;
    tilt?: number;
    gap?: number;
  }

  export interface ShelfOptions {
    align?: 'left' | 'center' | 'right';
    showProgress?: boolean;
    onBookClick?: (book: Book, element: HTMLElement) => void;
  }

  export interface BookOptions {
    showProgress?: boolean;
    onClick?: (book: Book, element: HTMLElement) => void;
  }

  export function createBook(book: Book, options?: BookOptions): HTMLElement;
  export function createShelf(books: Book[], options?: ShelfOptions): HTMLElement;
  export function initLoadingState(wrapperId: string, loadingId: string): void;
  export function initModal(modalId: string): { open: (book: Book) => void; close: () => void } | null;
  export function getThickness(pages: number, min?: number, max?: number): number;
  export function getHeight(pages: number, min?: number, max?: number): number;
  export function muteColor(hex: string, saturation?: number): string;
  export function isLightColor(hex: string): boolean;
  export function getTextColor(bgColor: string): string;
  export function getRandomLoadingMessage(): string;

  const SimpleShelf: {
    createBook: typeof createBook;
    createShelf: typeof createShelf;
    initLoadingState: typeof initLoadingState;
    initModal: typeof initModal;
    getThickness: typeof getThickness;
    getHeight: typeof getHeight;
    muteColor: typeof muteColor;
    isLightColor: typeof isLightColor;
    getTextColor: typeof getTextColor;
    getRandomLoadingMessage: typeof getRandomLoadingMessage;
  };

  export default SimpleShelf;
}
`;

fs.writeFileSync(path.join(distDir, 'simpleshelf.d.ts'), dts.trim());

console.log('Build complete!');
console.log('  - dist/simpleshelf.css');
console.log('  - dist/simpleshelf.js (UMD)');
console.log('  - dist/simpleshelf.esm.js (ESM)');
console.log('  - dist/simpleshelf.d.ts (TypeScript)');
