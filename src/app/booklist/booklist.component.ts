import { Component } from '@angular/core';
import { Ibook } from '../book.interface';
import { books } from '../books';
import { RouterLink } from '@angular/router';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-booklist',
  imports: [RouterLink],
  templateUrl: './booklist.component.html',
  styleUrl: './booklist.component.css'
})
export class BooklistComponent {
  products: Ibook[] = books;

  constructor(private cs:CartService){}

  toCart(param: Ibook){
    this.cs.toCart(param);
    alert(param.title + ` added successfully to cart.`);
  }
}
