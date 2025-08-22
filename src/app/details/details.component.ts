import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Ibook } from '../book.interface';
import { books } from '../books';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent {

  id:number = 0;
  book:Ibook | undefined = {} as Ibook;
  products:Ibook[] = books;

  constructor(private route:ActivatedRoute, private cs:CartService){
      let id = Number(this.route.snapshot.params['id']);
      this.book = books.find(val => val.id == id);
    }

    toCart(param: Ibook){
      this.cs.toCart(param);
      alert(param.title + ` added successfully to cart.`);
    }

  }



