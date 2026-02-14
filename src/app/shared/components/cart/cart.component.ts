import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatRippleModule } from '@angular/material/core';
import { MatChipsModule } from '@angular/material/chips';
import { ProductCardComponent } from '../product-card/product-card.component';
import { SkeletonComponent } from '../skeleton/skeleton.component';
import { Product } from '../../models/cart.model';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import Swal from 'sweetalert2';
import { environment } from '../../../../enviroments/enviroment';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatBadgeModule,
    MatCardModule,
    MatDividerModule,
    MatTooltipModule,
    MatRippleModule,
    MatSnackBarModule,
    MatChipsModule,
    ProductCardComponent,
    SkeletonComponent,
  ],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
})
export class CartComponent implements OnInit {
  cartService = inject(CartService);
  isLoading = signal(true);
  private snackBar = inject(MatSnackBar);
  skeletonArray: number[] = [1, 2, 3, 4];
  skeletonCartItems: number[] = [1, 2, 3];

  products: Product[] = [];

  ngOnInit(): void {
    this.loadProducts();

    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        this.isLoading.set(false);
      }, 1000);
    }, 100);
  }

  loadProducts(): void {
    this.cartService.getProductList().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (error) => {
        this.isLoading.set(false);
      },
    });
  }

  addProduct(id: number): void {
    const product = this.products.find((p) => p.id === id);
    if (product) {
      const numericPrice = product.originalPrice || 0;

      const cartItem = {
        id: product.id,
        name: product.title,
        price: numericPrice,
        quantity: 1,
      };

      this.cartService.addItem(cartItem);

      this.snackBar.open(`${product.title} Added to cart`, 'Close', {
        duration: 3000,
        horizontalPosition: 'end',
        verticalPosition: 'top',
        panelClass: ['custom-snackbar'],
      });
    }
  }

  removeItem(id: number): void {
    const product = this.products.find((p) => p.id === id);
    this.cartService.removeItem(id);

    this.snackBar.open(`${product?.title || 'Product'} removed`, 'Close', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: ['custom-snackbar'],
    });
  }

  clearCart(): void {
    Swal.fire({
      title: 'Empty cart?',
      text: 'This action cannot be undone',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, empty',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.cartService.clearCart();
        this.snackBar.open('Cart emptied successfully', 'Close', {
          duration: 3000,
          horizontalPosition: 'end',
          verticalPosition: 'top',
          panelClass: ['custom-snackbar'],
        });
      }
    });
  }

  getProductImage(id: number): string {
    const product = this.products.find((p) => p.id === id);
    return product?.imageUrl || `${environment.placeHolder}/80x80?text=Producto`;
  }

  handleImageError(event: any): void {
    event.target.src = `${environment.placeHolder}/300x200?text=Producto+No+Disponible`;
  }

  scrollToCart(): void {
    const cartSection = document.querySelector('.cart-section');
    cartSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  trackByIndex(index: number, item: any): number {
    return index;
  }
}
