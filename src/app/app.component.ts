import { Component, ChangeDetectionStrategy } from '@angular/core';
import {RouterLink, RouterOutlet} from "@angular/router";
import {DarkLight} from './component-dark-light-mode/dark-light';

@Component({
    selector: 'app-root',
    template: `
    <main>
      <header class = "brand-name">
        <a [routerLink]="['']">
        <img class = "brand-logo" src = "assets/logo.svg"
        alt="logo" aria-hidden="true">
        </a>
        <app-light-dark-component></app-light-dark-component>
      </header>
      <section class = "content">
        <router-outlet></router-outlet>
      </section>
    </main>
    `,
    styleUrls: ['./app.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterOutlet, RouterLink, DarkLight]
})
export class AppComponent {
}