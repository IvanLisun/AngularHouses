import {Component, inject, Input, ChangeDetectionStrategy} from '@angular/core';

import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HousingService } from '../services/housing.service';
import { HousingLocationInterface } from '../housing-location/housing-location.interface';
import {ActivatedRoute, Router, RouterModule} from "@angular/router";

@Component({
    selector: 'app-add-or-edit-house-form',
    imports: [ReactiveFormsModule, RouterModule],
    templateUrl: './add-or-edit-house-form.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./add-or-edit-house-form.css']
})
export class AddOrEditNewHouseFormComponent {
    housingService: HousingService = inject(HousingService);
    router: Router = inject(Router);
    route: ActivatedRoute = inject(ActivatedRoute);

    housingLocationList: HousingLocationInterface[] = [];

    @Input() existingLocation?: HousingLocationInterface;

    constructor() {
        this.housingService.getAllHousingLocations();
        this.housingLocationList = this.housingService.housingLocationList();
        }

    applyForm = new FormGroup({
        name: new FormControl(''),
        city: new FormControl(''),
        state: new FormControl(''),
        photo: new FormControl(''),
    });

    async ngOnInit() {

        const id = this.route.snapshot.params['id'];

        if (id) {
            this.existingLocation = await this.housingService.getHousingLocationById(id);

            if (this.existingLocation) {
                this.applyForm.patchValue({
                    name: this.existingLocation.name,
                    city: this.existingLocation.city,
                    state: this.existingLocation.state,
                    photo: this.existingLocation.photo,
                });
            }
        }
        else {
            this.existingLocation = undefined;
            this.applyForm.reset();
        }
    }

    async submitApplication() {
        const name = this.applyForm.value.name ?? '';
        const city = this.applyForm.value.city ?? '';
        const state = this.applyForm.value.state ?? '';
        const photo = this.applyForm.value.photo ?? '';

        if (!name || !city) return;

        if (this.existingLocation) {
            const updatedLocation: HousingLocationInterface = {
                id: this.existingLocation.id,
                name,
                city,
                state,
                photo,
                wifi: this.existingLocation.wifi,
                laundry: this.existingLocation.laundry,
                availableUnits: this.existingLocation.availableUnits,
                latitude: this.existingLocation.latitude,
                longitude: this.existingLocation.longitude
            };

            await this.housingService.updateHousingLocation(Number(updatedLocation.id), updatedLocation);
        } else {
            const currentList = this.housingService.housingLocationList();

            const nextId = currentList.length > 0
                ? Math.max(...currentList.map((loc:HousingLocationInterface) => Number(loc.id) || 0)) + 1
                : 0;

            const newLocation: HousingLocationInterface = {
                id: nextId,
                name,
                city,
                state,
                photo,
                wifi: true,
                laundry: true,
                availableUnits: 1,
                latitude: 0,
                longitude: 0
            };

            await this.housingService.createNewHousingLocation(newLocation);
        }

        this.applyForm.reset();
        this.router.navigate(['/']);
    }
}