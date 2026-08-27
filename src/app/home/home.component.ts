import {Component, inject, ChangeDetectionStrategy, signal, computed} from '@angular/core';
import {HousingLocationComponent} from "../housing-location/housing.location.component";
import {HousingService} from "../services/housing.service";
import {ReactiveFormsModule} from '@angular/forms';
import {SpecialThingDirective} from "../directives/special-thing.directive";
import {SearchBoxComponent} from "../component-search-box/search-box";
import {RouterLink} from "@angular/router";
import {FavoritesStore} from "../stores/favorites-store";

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    imports: [ReactiveFormsModule, HousingLocationComponent, SpecialThingDirective, SearchBoxComponent, RouterLink],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrls: ['./home.component.css'],
})
export class HomeComponent {

    readonly housingService = inject(HousingService);
    readonly favoritesStore = inject(FavoritesStore);

    readonly searchQuery = signal('');
    constructor() {
        this.housingService.getAllHousingLocations();
    }

    readonly filteredLocationList = computed(() => {
        const query = this.searchQuery().toLowerCase().trim();
        const locations = this.housingService.housingLocationList();

        if (!query) {
            return locations;
        }

        return locations.filter(item =>
            item.city.toLowerCase().includes(query) ||
            item.name.toLowerCase().includes(query) ||
            item.state.toLowerCase().includes(query)
        )
    })

    filteredResults(text: string) {
        this.searchQuery.set(text);
    }

    async deleteHousingLocation(id: number | string) {
        await this.housingService.deleteHousingLocationById(Number(id));
    }
}