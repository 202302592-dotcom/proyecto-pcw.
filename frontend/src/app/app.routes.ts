import { Routes } from '@angular/router';
import { ProductosComponent } from './productos/productos'
import { HomeComponent } from './home/home';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path:'productos', component: ProductosComponent}
];
