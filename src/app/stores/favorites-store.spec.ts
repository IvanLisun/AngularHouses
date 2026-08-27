import { TestBed } from '@angular/core/testing';
import { FavoritesStore } from './favorites-store';
import { describe, it, beforeEach, expect } from 'vitest';
import {FavoritesService} from "../services/favorites.service";

describe('FavoritesStore', () => {
  let store: InstanceType<typeof FavoritesStore>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [FavoritesStore],
    });
    store = TestBed.inject(FavoritesStore);
  });

  it('should be created', () => {
    expect(store).toBeTruthy();
  });

  it('should add a house to favorites', () => {
    const store = TestBed.inject(FavoritesStore);

    store.toggleFavorite(5);

    expect(store.favoriteIds()).toContain(5);
  })
});
