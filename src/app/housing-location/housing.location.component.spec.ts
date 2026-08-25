import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HousingLocationComponent } from './housing.location.component';
import { describe, it, beforeEach, expect } from 'vitest';

describe('HousingLocationComponent', () => {
    let component: HousingLocationComponent;
    let fixture: ComponentFixture<HousingLocationComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [HousingLocationComponent],
            providers: [provideRouter([])]
        }).compileComponents();

        fixture = TestBed.createComponent(HousingLocationComponent);
        component = fixture.componentInstance;

        component.housingLocation = {
            id: 999,
            name: 'Test Home',
            city: 'Test City',
            state: 'TS',
            photo: 'test.jpg',
            availableUnits: 1,
            wifi: true,
            laundry: false,
            latitude: 46.9480,
            longitude: 7.4474
        };

        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should render the correct photo and alt text', () => {
        const compiled = fixture.nativeElement as HTMLElement;
        const img = compiled.querySelector('img');

        expect(img).toBeTruthy();
        expect(img?.getAttribute('src')).toContain('test.jpg');
        expect(img?.getAttribute('alt')).toEqual('Exterior photo of Test Home');
    });

    it('name and city have be displayed correctly', () => {
        const compiled = fixture.nativeElement as HTMLElement;
        const locationElement = compiled.querySelector('.listing-location');

        expect(locationElement).toBeTruthy();
        expect(locationElement?.textContent).toContain('Test City');
        expect(locationElement?.textContent).toContain('TS');
    });

    it('should render the wi-fi badge when wi-fi is true', () => {
        const compiled = fixture.nativeElement as HTMLElement;
        const wifiBadge = compiled.querySelector('.features .badge');

        expect(wifiBadge).toBeTruthy();
        expect(wifiBadge?.textContent).toContain('WI-FI');
    });

    it('should not render the laundry when laundry is false', () => {
        const compiled = fixture.nativeElement as HTMLElement;
        const badges = compiled.querySelectorAll('.features .badge');

        const laundryBadge = Array.from(badges).find(b => b.textContent?.includes('Laundry'));

        expect(laundryBadge).toBeFalsy();
    });
});
