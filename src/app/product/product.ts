
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [FormsModule, CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {

  productName: string = '';
  productPrice: number | null = null;
  productQuantity: number | null = null;
  productCategory: string = '';

  products: any[] = [];

  saveProduct() {

    if (
      !this.productName ||
      this.productPrice === null ||
      this.productQuantity === null ||
      !this.productCategory
    ) {
      alert('Please fill in all fields!');
      return;
    }

    const newProduct = {
      name: this.productName,
      price: this.productPrice,
      quantity: this.productQuantity,
      category: this.productCategory,
      description: ''
    };

    this.products.push(newProduct);

    this.productName = '';
    this.productPrice = null;
    this.productQuantity = null;
    this.productCategory = '';
  }
}
