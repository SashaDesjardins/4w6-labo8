import { Component } from '@angular/core';
import { SpecialPipe } from '../pipe/special-pipe';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-plumbing',
  imports: [SpecialPipe,DatePipe],
  templateUrl: './plumbing.html',
  styleUrl: './plumbing.css'
})
export class Plumbing {

  maDate : string = "2025-11-15";

  constructor() { }

}
