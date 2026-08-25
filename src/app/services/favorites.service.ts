import {Injectable, signal, computed} from '@angular/core';

@Injectable ({
    providedIn: 'root'
})
export class FavoritesService {
    favoriteIds = signal<Set<number | string>>(new Set());

    favoritesCount = computed(() => this.favoriteIds().size);

    isFavorite(id: number | string): boolean {
        return this.favoriteIds().has(id);
    }

    toggleFavorite(id: number | string): void {
        return this.favoriteIds.update((currentIds) => {
            const updatedIds = new Set(currentIds);

            if (updatedIds.has(id)) {
                updatedIds.delete(id);
            }
            else {
                updatedIds.add(id);
            }

            return updatedIds;
        });
    }

    clearFavorites(): void {
        this.favoriteIds.set(new Set());
    }
}
