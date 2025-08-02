import { Routes } from '@angular/router';
import { HomeComponent } from './RegistrationHome/home.component';
import { DisplayComponent } from './Display/display.component';
export const routes: Routes = [
    {path:'',component:HomeComponent},
    {path:'display',component:DisplayComponent}
];
