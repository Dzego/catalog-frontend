import { Component } from '@angular/core';
import { ProductsService } from '../../core/services/products';
import { ReactiveFormsModule,FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Product } from '../../Models/Product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
    products: Product[] = [];
    form!: FormGroup;

    constructor(
      private fb: FormBuilder,
      private productsService: ProductsService
    ) {}

  
  ngOnInit(): void {
    this.form = this.fb.nonNullable.group({
      name: ['', Validators.required],
      category: ['', Validators.required],
      price: [0, Validators.min(0)],
      inStock: [true]
    });
  
    this.load();
    console.log('products ',this.products);
  }
  
  load() {
    this.productsService.getAll().subscribe({
      next: (data) => {
        debugger;
        this.products = data;
        console.log('Products from API:', this.products);
      },
      error: (err) => {
        debugger;
        console.error('API error:', err)}
    });
  }


  create() {
    if (this.form.invalid) return;

    this.productsService.create(this.form.getRawValue())
      .subscribe(p => {
        this.products.unshift(p);
        this.form.reset({ name: '', category: '', price: 0, inStock: true });
      });
  }

    delete(id: number) {
    this.productsService.delete(id)
      .subscribe(() => {
        this.products = this.products.filter(p => p.id !== id);
      });
  }

}
