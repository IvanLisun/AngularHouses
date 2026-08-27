import {Component, EventEmitter, inject, Input, Output, ChangeDetectionStrategy, output} from '@angular/core';

import {RouterLink} from "@angular/router";
import {ShortenPipe} from "../shorten-pipe/shorten.pipe";
import {SpecialThingDirective} from "../directives/special-thing.directive";
import {ScaleDirective} from "../directives/scale-directive";
import {NgIcon, provideIcons} from "@ng-icons/core";
import {heroHeartSolid} from "@ng-icons/heroicons/solid";
import {heroHeart} from "@ng-icons/heroicons/outline";
import {FavoritesStore} from "../stores/favorites-store";
import {HousingLocationInterface} from "./housing-location.interface";

@Component({
    selector: 'app-housing-location',
    imports: [RouterLink, ShortenPipe, SpecialThingDirective, ScaleDirective, NgIcon],
    templateUrl: './housing.location.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrls: ['./housing.location.component.css'],
    providers: [provideIcons({ heroHeart, heroHeartSolid })],
})
export class HousingLocationComponent {

    @Input() housingLocation!: HousingLocationInterface;

    readonly favoritesStore = inject(FavoritesStore);
    readonly isFavorite = () => this.favoritesStore.favoriteIds().includes(this.housingLocation.id);

    locationDeleted = output<number | string>();

    toggleFavorite(id: number) {
        this.favoritesStore.toggleFavorite(id);
    }
    onDelete(event: MouseEvent) {
        event.stopPropagation();
        this.locationDeleted.emit(this.housingLocation.id);
    }
}
