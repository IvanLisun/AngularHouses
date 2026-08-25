import {inject, Injectable} from '@angular/core';
import { HousingLocationInterface } from '../housing-location/housing-location.interface';
import database from '../db/database.json';

@Injectable({
    providedIn: 'root'
})
export class HousingService {
    url = 'http://localhost:3000/locations';

    constructor() { }

    protected housingLocationList: HousingLocationInterface[] = database.locations.map((loc: any) => ({
        ...loc,
        id: Number(loc.id)
    })) as HousingLocationInterface[];

    async getAllHousingLocations(): Promise<HousingLocationInterface[]> {
        const data = await fetch(this.url);
        return await data.json() ?? [];
    }

    async getHousingLocationById(id: string): Promise<HousingLocationInterface | undefined> {
        const response = await fetch(`${this.url}/${id}`);
        return await response.json() ?? {};
    }

    async submitApplication(firstName: string, lastName: string, email: string, phone: string) {
        console.log(`Home application received: firstName: ${firstName}, lastName: ${lastName}, email: ${email}., phone: ${phone}`)
    }

    async deleteHousingLocationById(id: number): Promise<void> {
        await fetch(`${this.url}/${id}`, {
            method: 'DELETE'
        });
    }

    async updateHousingLocation(id: number, housingLocation: HousingLocationInterface) {
        await fetch(`${this.url}/${id}`, {
            method: "PUT",
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(housingLocation)
        })
    }

    async createNewHousingLocation(housingLocation: HousingLocationInterface): Promise<void> {
        await fetch(this.url, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(housingLocation)
        });
    }

}