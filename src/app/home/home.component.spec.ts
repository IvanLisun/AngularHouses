import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomeComponent } from './home.component';
import { describe, it, beforeEach, expect } from 'vitest';
import { HousingService } from '../services/housing.service';
import { signal } from '@angular/core';

class MockHousingService {
    housingLocationList = signal([
        { id: 1, name: 'A', city: 'Bern', state: 'BE', photo: '', availableUnits: 1, wifi: true, laundry: false, latitude: 46.9480, longitude: 7.4474 },
        { id: 2, name: 'Place B', city: 'Zurich', state: 'ZH', photo: '', availableUnits: 1, wifi: true, laundry: false, latitude: 0, longitude: 0 }
    ]);
    getAllHousingLocations() {}
}

describe('HomeComponent', () => {
    let component: HomeComponent;
    let fixture: ComponentFixture<HomeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [HomeComponent],
            providers: [
                provideRouter([]),
                { provide: HousingService, useClass: MockHousingService }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(HomeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});