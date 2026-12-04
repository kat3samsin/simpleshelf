/**
 * SimpleShelf - A beautiful 3D bookshelf component
 * https://github.com/kat3samsin/simpleshelf
 */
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
/**
 * Calculate book thickness based on page count
 */
export declare function getThickness(pages: number, min?: number, max?: number): number;
/**
 * Calculate book height based on page count
 */
export declare function getHeight(pages: number, min?: number, max?: number): number;
/**
 * Mute/desaturate a hex color
 */
export declare function muteColor(hex: string, saturation?: number): string;
/**
 * Check if a color is light (needs dark text)
 */
export declare function isLightColor(hex: string): boolean;
/**
 * Get appropriate text color for a background
 */
export declare function getTextColor(bgColor: string): string;
/**
 * Get a random loading message
 */
export declare function getRandomLoadingMessage(): string;
/**
 * Normalize a book input into a full Book object.
 * Fills in defaults and random values for missing properties.
 */
export declare function normalizeBook(input: BookInput): Book;
/**
 * Normalize an array of book inputs
 */
export declare function normalizeBooks(inputs: BookInput[]): Book[];
/**
 * Create a book element
 */
export declare function createBook(input: BookInput, options?: BookOptions): HTMLElement;
/**
 * Create a shelf with books
 */
export declare function createShelf(books: BookInput[], options?: ShelfOptions): HTMLElement;
/**
 * Initialize loading state
 */
export declare function initLoadingState(wrapperId: string, loadingId: string): void;
export interface ModalController {
    open: (book: Book) => void;
    close: () => void;
}
/**
 * Initialize modal functionality
 */
export declare function initModal(modalId: string): ModalController | null;
declare const SimpleShelf: {
    createBook: typeof createBook;
    createShelf: typeof createShelf;
    normalizeBook: typeof normalizeBook;
    normalizeBooks: typeof normalizeBooks;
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
