import { signalStore, withState, withMethods, patchState } from '@ngrx/signals';

export const FavoritesStore = signalStore(
    { providedIn: 'root' },
    withState({
        favoriteIds: [] as number[]
    }),
    withMethods((store) => ({
        toggleFavorite(id: number) {
            const currentIds = store.favoriteIds();

            if (currentIds.includes(id)) {
                patchState(store, {
                    favoriteIds: currentIds.filter(item => item !== id)
                });
            } else {
                patchState(store, {
                    favoriteIds: [...currentIds, id]
                });
            }
        },

        clearFavorites() {
            patchState(store, {
                favoriteIds: []
            });
        }
    }))
);