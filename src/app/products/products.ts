import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent {

 products = [
  { name: 'Harness', price: 150, available: true, category: 'Food', image: 'harness.jpg' },
  { name: 'Toy', price: 99, available: true, category: 'Food', image: 'toy.jpg' },
  { name: 'Collar', price: 120, available: true, category: 'Drinks', image: 'collar.jpg' },
  { name: 'Bed', price: 150, available: false, category: 'Food', image: 'bed.jpg' },
  { name: 'Knitted Dress', price: 150, available: false, category: 'Food', image: 'dress.jpg' },
  { name: 'Bunny Headband', price: 150, available: false, category: 'Food', image: 'headband.jpg' },
];


  cart: any[] = [];
  selectedCategory: string = 'All';

get filteredProducts() {
  if (this.selectedCategory === 'All') {
    return this.products;
  }
  return this.products.filter(
    product => product.category === this.selectedCategory
  );
}


  addToCart(product: any) {
    if (!product.available) {
      alert(`${product.name} is out of stock!`);
      return;
    }
    this.cart.push(product);
    alert(`${product.name} added to cart!`);
  }

  get cartCount(): number {
  return this.cart.length;
}

get totalPrice(): number {
  return this.cart.reduce((total, item) => total + item.price, 0);
}

removeFromCart(index: number) {
  this.cart.splice(index, 1);
}

}
