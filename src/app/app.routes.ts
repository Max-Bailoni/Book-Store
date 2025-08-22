import { Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { HomeComponent } from './home/home.component';
import { BooklistComponent } from './booklist/booklist.component';
import { DetailsComponent } from './details/details.component';
import { CartComponent } from './cart/cart.component';

export const routes: Routes = [

    { path: '', component: HomeComponent },
    { path: 'about', component: AboutComponent },
    { path: 'books', component: BooklistComponent },
    { path: 'details/:id', component: DetailsComponent},
    { path: 'cart', component: CartComponent }

];
