import {Component, inject, ChangeDetectionStrategy} from '@angular/core';

import {ActivatedRoute} from "@angular/router";
import {HousingService} from "../services/housing.service";
import {HousingLocationInterface} from "../housing-location/housing-location.interface";
import {FormComponent} from "../component-form/form.component";
import {MapComponent} from "../component-map/map.component";

@Component({
    selector: 'app-details',
    imports: [FormComponent, MapComponent],
    templateUrl: "./details.component.html",
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./details.component.css']
})
export class DetailsComponent {
    route: ActivatedRoute = inject(ActivatedRoute);
    housingService: HousingService = inject(HousingService);
    housingLocation: HousingLocationInterface | undefined;

    constructor() {
        const housingLocationId = this.route.snapshot.params['id'];
        this.housingService.getHousingLocationById(housingLocationId).then(housingLocation => {
            this.housingLocation = housingLocation;
            console.log('Loaded housing location:', housingLocation);
        })
    }
}