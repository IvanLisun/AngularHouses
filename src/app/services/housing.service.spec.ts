import { describe, it, beforeEach, expect, vi } from 'vitest';
import { HousingService } from './housing.service';

describe('HousingService', () => {
    let service: HousingService;

    beforeEach(() => {
        service = new HousingService();
    });

    it('HousingService should be created', () => {
        expect(service).toBeTruthy();
    });

    it('HousingService url should be correct', () => {
        expect(service.url).toEqual('http://localhost:3000/locations');
    });

    it('HousingService should log application details to console', async () => {
        vi.spyOn(console, 'log');

        await service.submitApplication('John', 'Doe', 'john@example.com', "0793215325");

        expect(console.log).toHaveBeenCalledWith('Home application received: firstName: John, lastName: Doe, email: john@example.com., phone: 0793215325');
    });
});
