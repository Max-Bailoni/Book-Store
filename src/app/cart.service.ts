import { Injectable } from '@angular/core';
import { Ibook } from './book.interface';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cart: Ibook[] = [];
  constructor() { }

  toCart(book:Ibook){
      this.cart.push({...book}); 
  }

  getCart(){
    return this.cart;
  }

  totalPrice(){
    let total = 0;
    let shippingRate = 1.1
    
    for (const book of this.cart) {
      total = (total + book.price) * shippingRate;
    }

    if (total > 40) {
      total = total - (total * 0.15)
    }

    return total;
  }
}
