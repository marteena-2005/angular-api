import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})


export class Api {

  async getProduct() {
    const res = await fetch('https://dummyjson.com/products');
    const data = await res.json()
    return data;
  }
  async getProductById(id:string) {
    const res = await fetch('https://dummyjson.com/products/'+id );
    const data = await res.json()
    return data;
  }
}
