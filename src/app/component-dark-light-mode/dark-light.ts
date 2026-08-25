import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { ThemeService } from '../services/theme.service';

@Component({
    selector: 'app-light-dark-component',
    imports: [],
    templateUrl: `./dark-light.html`,
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrl: `./dark-light.css`
})
export class DarkLight {
    readonly themeService = inject(ThemeService);

    onToggle(): void {
        this.themeService.toggleTheme();
    }
}