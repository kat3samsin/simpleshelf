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