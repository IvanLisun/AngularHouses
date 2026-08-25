import { Component, Input, AfterViewInit, ChangeDetectionStrategy } from '@angular/core';

import * as L from 'leaflet';

@Component({
    selector: 'app-map',
    imports: [],
    templateUrl: './map.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./map.component.css']
})
export class MapComponent implements AfterViewInit {
    @Input() latitude!: number;
    @Input() longitude!: number;
    @Input() locationName: string = '';

    private map: any;

    ngAfterViewInit(): void {
        console.log('Latitude:', this.latitude, 'Longitude:', this.longitude);
        if (this.latitude && this.longitude) {
            this.initMap();
        }
        else {
            console.error("Error. there are no configured coordinates yet");
        }
    }

    private initMap(): void {
        this.map = L.map('map').setView([this.latitude, this.longitude], 13);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap contributors'
        }).addTo(this.map);

        L.marker([this.latitude, this.longitude]).addTo(this.map)
            .bindPopup(`<b>${this.locationName}</b>`)
            .openPopup();
    }
}