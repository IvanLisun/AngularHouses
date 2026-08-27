import { Injectable } from '@angular/core';
import database from '../db/database.json';
import { HousingLocationInterface } from '../housing-location/housing-location.interface'
import {patchState, signalState} from "@ngrx/signals";

interface HousingState {
    housingLocationList: HousingLocationInterface[];
    isLoading: boolean;
    error: string | null;
}

@Injectable({
    providedIn: 'root'
})
export class HousingService {
    url = 'http://localhost:3000/locations';

    private readonly state = signalState<HousingState>({
        housingLocationList: database.locations.map((loc: any) => ({
            ...loc,
            id: Number(loc.id)
        })) as HousingLocationInterface[],
        isLoading: false,
        error: null
    });

    constructor() { }

    readonly housingLocationList = this.state.housingLocationList;
    readonly isLoading = this.state.isLoading;
    readonly error = this.state.error;

    async getAllHousingLocations(): Promise<void> {
        patchState(this.state, { isLoading: true, error: null });

        try {
            const response = await fetch(this.url);
            if (!response.ok) throw new Error("Couldn't load your data. Please try again")

            const data: HousingLocationInterface[] = await response.json() ?? [];

            patchState(this.state, {
                housingLocationList: data,
                isLoading: false
            });
        } catch (err: any) {
            patchState(this.state, {
                error: err.message,
                isLoading: false
            });
        }
    }

    async getHousingLocationById(id: string): Promise<HousingLocationInterface | undefined> {
        const response = await fetch(`${this.url}/${id}`);
        return await response.json() ?? {};
    }

    async submitApplication(firstName: string, lastName: string, email: string, phone: string) {
        console.log(`Home application received: firstName: ${firstName}, lastName: ${lastName}, email: ${email}., phone: ${phone}`)
    }

    async deleteHousingLocationById(id: number): Promise<void> {
        try {
            const response = await fetch(`${this.url}/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error(`Failed to delete location with id ${id}`);
            }

            patchState(this.state, (state) => ({
                housingLocationList: state.housingLocationList.filter(item => item.id !== id)
            }));

        } catch (error) {
            console.error('Error deleting housing location:', error);
            throw error;
        }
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