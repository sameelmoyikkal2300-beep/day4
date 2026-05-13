import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../api';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-productdetails',
  imports: [RouterLink],
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css',
})
export class Productdetails {
  product:any;
  constructor(private api: Api, private cdr: ChangeDetectorRef, private route: ActivatedRoute)  {}
  ngOnInit() {
    let id = this.route.snapshot.paramMap.get('id');
    if(id) {
      this.api.getFakeStoreItemDetails(id).subscribe((res:any)=>{
        this.product = res;
        this.cdr.detectChanges();
      })
}
}
}