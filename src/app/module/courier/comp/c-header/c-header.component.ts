import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-c-header',
  standalone: false,
  templateUrl: './c-header.component.html',
  styleUrl: './c-header.component.css'
})
export class CHeaderComponent {
  constructor(public router:Router){}
  logout(){
    this.router.navigate(['/login']);
  }
}
