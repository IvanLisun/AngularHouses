import { signalStore, withState, withMethods, patchState } from '@ngrx/signals';
import { withStorageSync } from '@angular-architects/ngrx-toolkit';

export const FavoritesStore = signalStore(
    // Macht den Store global verfügbar
    { providedIn: 'root' },
    withState({
        favoriteIds: [] as number[] // ein Array für die Favoriten.
    }),

    withStorageSync({
        key: 'housing-favorites-v2', // leer den Cache des Browsers
        storage: () => localStorage,
        select: (state) => ({ favoriteIds: state.favoriteIds }),
    }),

    withMethods((store) => ({
        toggleFavorite(id: number) {
            const currentIds = store.favoriteIds(); // IDs aus dem Store-Signal auslesen
            if (currentIds.includes(id)) {
                patchState(store, { // Wenn die Id schon vorhanden ist, filtern wir sie
                    favoriteIds: currentIds.filter(item => item !== id)
                });
            } else {
                patchState(store, {
                    favoriteIds: [...currentIds, id]
                });
            }
        },

        clearFavorites() { // Setzt alle Favoriten zurück
            patchState(store, {
                favoriteIds: []
            });
        }
    }))
);