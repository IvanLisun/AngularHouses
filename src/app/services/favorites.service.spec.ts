import { TestBed } from '@angular/core/testing';
import { FavoritesService } from './favorites.service';
import { describe, it, beforeEach, expect } from 'vitest';

describe('FavoritesService', () => {
    let service: FavoritesService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(FavoritesService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('start with no favorites', () => {
        expect(service.favoritesCount()).toBe(0);
        expect(service.isFavorite(1)).toBe(false);
    })

    it('id should be already present', () => {
        let testId = 1;
        expect(service.isFavorite(testId)).toBeFalsy();

        service.toggleFavorite(testId);

        expect(service.isFavorite(testId)).toBeTruthy();
        expect(service.favoritesCount()).toBe(1);
        expect(service.favoriteIds().has(testId)).toBeTruthy();
    })
});
