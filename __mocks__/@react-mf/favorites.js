import { of } from "rxjs";

export const favorites = jest.fn(() => of([]));
export const favoritesCount = jest.fn(() => of(0));
export const toggleFavorite = jest.fn();
export const isFavorite = jest.fn(() => of(false));
