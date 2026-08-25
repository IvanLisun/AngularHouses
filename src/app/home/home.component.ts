import {Component, inject, ChangeDetectionStrategy, output, Input} from '@angular/core';
import {HousingLocationComponent} from "../housing-location/housing.location.component";
import {HousingLocationInterface} from '../housing-location/housing-location.interface';
import {HousingService} from "../services/housing.service";
import {ReactiveFormsModule} from '@angular/forms';
import {SpecialThingDirective} from "../directives/special-thing.directive";
import {SearchBoxComponent} from "../component-search-box/search-box";
import {RouterLink} from "@angular/router";
import {FavoritesService} from "../services/favorites.service";

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    imports: [ReactiveFormsModule, HousingLocationComponent, SpecialThingDirective, SearchBoxComponent, RouterLink],
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./home.component.css'],
})
export class HomeComponent {
    housingLocationList: HousingLocationInterface[] = [];
    filteredLocationList: HousingLocationInterface[] = [];
    housingService: HousingService = inject(HousingService);
    favoritesService = inject(FavoritesService);

    constructor() {
      this.housingService.getAllHousingLocations().then((housingLocationList: HousingLocationInterface[])=> {
          this.housingLocationList = housingLocationList;
          this.filteredLocationList = this.housingLocationList;
      });
    }

    filteredResults(text: string) {
        if (!text || text.trim() === '') {
            this.filteredLocationList = this.housingLocationList;
            return;
        }

        this.filteredLocationList = this.housingLocationList.filter(
            housingLocation =>
                housingLocation?.city.toLowerCase().includes(text.toLowerCase()) ||
                housingLocation?.name.toLowerCase().includes(text.toLowerCase()) ||
                housingLocation?.state.toLowerCase().includes(text.toLowerCase())
        );
    }

    onLocationAdded(newLocation: HousingLocationInterface) {
        this.housingLocationList.push(newLocation);
        this.filteredLocationList = [...this.housingLocationList];
    }

    onLocationDeleted(deletedId: number | string) {
        this.housingLocationList = this.housingLocationList.filter(
            item => item.id !== deletedId
        );
        this.filteredLocationList = this.filteredLocationList.filter(
            item => item.id !== deletedId
        );
    }

    protected readonly location = location;

    favoriteToggled = output<void>();
}