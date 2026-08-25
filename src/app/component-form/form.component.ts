import {Component, inject, ChangeDetectionStrategy} from '@angular/core';

import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {ActivatedRoute} from '@angular/router';
import {HousingService} from '../services/housing.service';

@Component({
    selector: 'app-component-form',
    imports: [ReactiveFormsModule],
    templateUrl: "./form.component.html",
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./form.component.css']
})
export class FormComponent {

    housingService = inject(HousingService);
    route: ActivatedRoute = inject(ActivatedRoute);

    housingLocationId = 0;

    constructor() {
    }

    applyForm = new FormGroup({
        firstName: new FormControl('', Validators.required),
        lastName: new FormControl('', Validators.required),
        email: new FormControl('', [Validators.required, Validators.email]),
        phone: new FormControl('', [Validators.required])
    })

    submitApplication() {
    this.housingService.submitApplication(
        this.applyForm.value.firstName ?? '',
        this.applyForm.value.lastName ?? '',
        this.applyForm.value.email ?? '',
        this.applyForm.value.phone ?? ''
    );
    }
}