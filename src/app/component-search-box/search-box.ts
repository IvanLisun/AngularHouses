import { Component, EventEmitter, Output, ChangeDetectionStrategy } from '@angular/core';

import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-search-box-component',
    templateUrl: './search-box.html',
    imports: [FormsModule],
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./search-box.css']
})
export class SearchBoxComponent {
    filterQuery: string = '';

    @Output() searchEvent = new EventEmitter<string>();

    onSearch() {
        this.searchEvent.emit(this.filterQuery);
    }

    clearSearch() {
        this.filterQuery = '';
        this.searchEvent.emit(this.filterQuery);
    }
}