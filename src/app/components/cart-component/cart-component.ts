import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-cart-component',
  styleUrl: './cart-component.css',
  templateUrl: './cart-component.html',
})

export class CartComponent {
  cartItems = [
  { id: 1, name: 'Laptop', price: 50000, quantity: 1 },
  { id: 2, name: 'Mouse', price: 800, quantity: 2 },
  { id: 3, name: 'Keyboard', price: 1500, quantity: 1 },
  { id: 4, name: 'Headphones', price: 2000, quantity: 2 }
];
get grandTotal(): number {
  return this.cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}
}
