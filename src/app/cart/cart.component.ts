import { Component } from '@angular/core';
import { CartService } from '../cart.service';
import { Ibook } from '../book.interface';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  cart:Ibook[] = [];
  total:number = 0;
  roundTotal:number = 0;
  roundShipping:number = 0;

  constructor(private cs:CartService){
    this.cart = this.cs.getCart();
    this.total = this.cs.totalPrice();
    this.roundTotal = Math.round(this.total);
    this.roundShipping = Math.round(this.total * 0.1);
  }
}
