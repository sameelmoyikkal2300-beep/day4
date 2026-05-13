import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-cards',
  standalone: true,
  imports: [],
  templateUrl: './cards.html',
  styleUrls: ['./cards.css'],
})
export class Cards {
@Input() sameel: any
}
