import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay } from 'rxjs';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private products$ = this.http
    .get<Product[]>('assets/data/products.json')
    .pipe(shareReplay(1));

  getAll(): Observable<Product[]> {
    return this.products$;
  }

  getById(id: number): Observable<Product | undefined> {
    return this.products$.pipe(map(list => list.find(p => p.id === id)));
  }
}
