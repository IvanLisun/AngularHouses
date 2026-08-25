import { Routes } from '@angular/router';
import { HomeComponent } from '../home/home.component';
import { DetailsComponent } from '../component-details/details.component';
import {AddOrEditNewHouseFormComponent} from "../component-add-or-edit-house-form/add-or-edit-house-form";

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent,
        title: 'HomePage'
    },
    {
        path: 'details/:id',
        component: DetailsComponent,
        title: 'Home details'
    },
    {
        path: 'edit/:id',
        component: AddOrEditNewHouseFormComponent,
        title: 'Add New House'
    },
    {
        path: 'add',
        component: AddOrEditNewHouseFormComponent,
        title: 'Add New House'
    }
];