import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class Signup {

  constructor(private router: Router) {

  }

  goToLoginUP() {
    this.router.navigate(['/login']);
  }

}
