import {Component, EventEmitter, inject, Input, Output, ChangeDetectionStrategy, output} from '@angular/core';

import {RouterLink} from "@angular/router";
import {ShortenPipe} from "../shorten-pipe/shorten.pipe";
import {SpecialThingDirective} from "../directives/special-thing.directive";
import {ScaleDirective} from "../directives/scale-directive";
import {HousingService} from "../services/housing.service";
import { HousingLocationInterface as HousingLocation } from './housing-location.interface';
import {NgIcon, provideIcons} from "@ng-icons/core";
import {heroHeartSolid} from "@ng-icons/heroicons/solid";
import {heroHeart} from "@ng-icons/heroicons/outline";

@Component({
    selector: 'app-housing-location',
    imports: [RouterLink, ShortenPipe, SpecialThingDirective, ScaleDirective, NgIcon],
    templateUrl: './housing.location.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./housing.location.component.css'],
    providers: [provideIcons({ heroHeart, heroHeartSolid })],
})
export class HousingLocationComponent {

  @Input() housingLocation!: HousingLocation;

  @Input() isFavorite = false;

  @Output() locationDeleted = new EventEmitter<number | string>();

  housingService: HousingService = inject(HousingService);

  async onDelete(event: Event) {
    event.stopPropagation();
    event.preventDefault();

    await this.housingService.deleteHousingLocationById(this.housingLocation.id);

    this.locationDeleted.emit(this.housingLocation.id);

  }
    favoriteToggled = output<void>();
}
