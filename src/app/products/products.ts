import { Component } from '@angular/core';
import { Card } from '../card/card';
import { Api } from '../api';

@Component({
  selector: 'app-products',
  imports: [Card],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  constructor(private api:Api){}

items:any[]=[];

ngOnInit(){

this.api.getProduct().then((res:any)=>this.items=res.products)


}




}