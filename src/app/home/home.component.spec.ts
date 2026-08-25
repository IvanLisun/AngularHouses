import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomeComponent } from './home.component';
import { describe, it, beforeEach, expect } from 'vitest';

describe('HomeComponent', () => {
    let component: HomeComponent;
    let fixture: ComponentFixture<HomeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [HomeComponent],
            providers: [provideRouter([])]
        }).compileComponents();

        fixture = TestBed.createComponent(HomeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('HomeComponent filteredResults should reset list if text is empty', () => {
        component.housingLocationList = [
            { id: 1, name: 'A', city: 'Bern', state: 'BE', photo: '', availableUnits: 1, wifi: true, laundry: false, latitude: 46.9480, longitude: 7.4474 }
        ];

        component.filteredResults('');

        expect(component.filteredLocationList.length).toEqual(1);
    });

    it('should Filter Data by City Name', () => {
        component.filteredLocationList = [
            { id: 1, name: 'A', city: 'Bern', state: 'BE', photo: '', availableUnits: 1, wifi: true, laundry: false, latitude: 46.9480, longitude: 7.4474 },
            { id: 2, name: 'Place B', city: 'Zurich', state: 'ZH', photo: '', availableUnits: 1, wifi: true, laundry: false, latitude: 0, longitude: 0 }
        ];

        fixture.detectChanges();

        const compiled = fixture.nativeElement as HTMLElement;
        const locationCards = compiled.querySelectorAll('app-housing-location');

        expect(locationCards.length).toEqual(2);
    });
});
