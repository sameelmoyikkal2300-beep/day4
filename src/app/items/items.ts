import { Component } from '@angular/core';
import { Itemcard } from "../itemcard/itemcard";
import { Api } from '../api';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-items',
  imports: [Itemcard],
  templateUrl: './items.html',
  styleUrl: './items.css',
})
export class Items {
  data:any[]=[];
  constructor(private apiservice:Api,private cdr:ChangeDetectorRef)  {}
  ngOnInit(){
    this.apiservice.getFakeStoreItems().subscribe((res:any)=>{
      this.data=res;
      this.cdr.detectChanges();
    })
  }
}
