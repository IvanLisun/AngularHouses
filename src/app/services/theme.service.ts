import { Injectable, signal, computed } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class ThemeService {
    theme = signal<'light' | 'dark'>('light');

    isDark = computed(() => this.theme() === 'dark');

    toggleTheme(): void {
        const nextTheme = this.isDark() ? 'light' : 'dark';

        this.theme.set(nextTheme);
        document.body.classList.toggle('dark-mode', nextTheme === 'dark');
    }
}
