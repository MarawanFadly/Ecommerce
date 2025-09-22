import { Component, OnInit } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { FlowbiteService } from '../../../core/service/flowbite-service'; // Adjust the path as needed
import { RouterLink, RouterLinkActive } from '@angular/router';
import { loginService } from '../../../core/service/auth/loginservice';
import { inject } from '@angular/core';
import { CartService } from '../../../core/service/cart/cart-service';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  standalone: true,
  providers: [FlowbiteService],
})
export class Navbar implements OnInit {
  isLoggedIn!: boolean;
  cartNumber: number = 0;

  constructor(
    private flowbiteService: FlowbiteService,
    private loginService: loginService,
    private cart: CartService
  ) {}

  ngOnInit(): void {
    this.loginService.userData.subscribe({
      next: (res) => {
        if (res !== null) {
          this.isLoggedIn = true;
        } else {
          this.isLoggedIn = false;
        }
      },
    });

    this.cart.cartNumber.subscribe({
      next: (res) => {
        console.log(res);
        this.cartNumber = res;
      },
    });

    if (this.loginService.userData !== null) {
      this.isLoggedIn = false;
    } else {
      this.isLoggedIn = true;
    }

    this.flowbiteService.loadFlowbite(() => {
      initFlowbite();
    });
  }

  signout() {
    this.loginService.logOut();
  }
}
