import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateProductDto, Product, UpdateProductDto } from '../../Models/Product';

@Injectable({
  providedIn: 'root',
})

export class ProductsService {
  private readonly apiUrl = 'http://localhost:5046/api/products';
  
  
  constructor(private http: HttpClient ) {}

  getAll(): Observable<Product[]> {
    let products = this.http.get<Product[]>(this.apiUrl);
    return this.http.get<Product[]>(this.apiUrl);
  }

  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  create(createProductDto: CreateProductDto): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, createProductDto);
  }

  update(id: number, createProductDto: UpdateProductDto): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, createProductDto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

}
