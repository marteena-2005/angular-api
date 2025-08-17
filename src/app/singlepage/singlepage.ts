import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api } from '../api';
import { Card } from '../card/card';

@Component({
  selector: 'app-singlepage',
  imports: [],
  templateUrl: './singlepage.html',
  styleUrl: './singlepage.css'
})
export class Singlepage {
  constructor(private api:Api,private route:ActivatedRoute){}

product:any;

ngOnInit(){
let id=this.route.snapshot.params['id'];
this.api.getProductById(id).then((product:any)=>this.product=product)

}
}
