// Servicio solicitado CartService

import { Injectable, signal, computed, effect } from '@angular/core';
import { CartItem, Product } from '../models/cart.model';
import { cleanPrice } from '../../utils/utils';
import { Observable, of } from 'rxjs';
import { MOCK_PRODUCTOS } from '../mocks/cart.mock';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  // Lista de items Signals
  private items = signal<CartItem[]>([]);

  readonly cartItems = this.items.asReadonly();


  // Funcion para computar el calculo total
  readonly totalCount = computed(() =>
    this.items().reduce((total, item) => total + item.quantity, 0),
  );

    // Funcion para computar el calculo de precio por cantidad

  readonly totalPrice = computed(() =>
    this.items()
      .reduce((total, item) => total + item.price * item.quantity, 0)
  );

  constructor() {
    effect(() => {

      // Se deja estos console por solicitud de la prueba sin embargo no deberiamos dejar codigo de consola por buenas practicas.
      console.log('Cart updated:');
      console.log('Items:', this.items());
      console.log('Total Items:', this.totalCount());
      console.log('Total Price: $', this.totalPrice());
    });
  }



  // Metodo add Item solicitado
  addItem(product: CartItem): void {
    const currentItems = this.items();
    const existingItem = currentItems.find((item) => item.id === product.id);

    if (existingItem) {
      this.items.update((items) =>
        items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      );
    } else {
      this.items.update((items) => [...items, { ...product, quantity: 1 }]);
    }
  }

  removeItem(productId: number): void {
    this.items.update((items) => items.filter((item) => item.id !== productId));
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }
    this.items.update((items) =>
      items.map((item) => (item.id === productId ? { ...item, quantity } : item)),
    );
  }

  clearCart(): void {
    this.items.set([]);
  }


public getProductList(): Observable<Product[]> {
  const products = MOCK_PRODUCTOS.map((item, index) => {
    const priceNum = cleanPrice(item.price);
    
    return {
      id: index + 1,
      title: item.title,
      description: item.description,
      source: item.source,
      link: item.link,
      imageUrl: item.imageUrl,
      rating: item.rating,
      ratingCount: item.ratingCount,
      productId: item.productId,
      originalPrice: priceNum, 
      price: String(priceNum), 
      specs: item.specs || [],
      quantity: 0
    };
  });
  
  return of(products);
}
}
