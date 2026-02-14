import { Component, Input, Output, EventEmitter, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { ProductModalComponent } from './modals/product-modal/product-modal.component';
import { DiscountPipe } from '../../pipes/discount-pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    DiscountPipe
  ],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
  animations: [
    trigger('productCardAnimation', [
      state('void', style({ opacity: 0, transform: 'translateY(20px)' })),
      state('*', style({ opacity: 1, transform: 'translateY(0)' })),
      transition('void => *', [
        animate('0.5s ease-out')
      ])
    ])
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductCardComponent {
  @Input() product!: any;
  @Output() addToCart = new EventEmitter<number>();
  @Output() imageError = new EventEmitter<Event>();
  range = [1, 2, 3, 4, 5];

  constructor(private dialog: MatDialog) {}


  onAddToCart(): void {
    this.addToCart.emit(this.product.id);
    this.showAddToCartAnimation();
  }

  onImageError(event: any): void {
    this.imageError.emit(event);
  }


  openProductModal(product: any): void {
    const dialogRef = this.dialog.open(ProductModalComponent, {
      width: '900px',
      maxWidth: '95vw',
      data: product,
      panelClass: 'product-modal-panel'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result?.action === 'addToCart') {
        this.addToCart.emit(result.product.id);
      }
    });
  }

  private showAddToCartAnimation(): void {
    const productCard = document.querySelector(`[data-product-id="${this.product.id}"]`);
    if (productCard) {
      productCard.classList.add('added-animation');
      setTimeout(() => {
        productCard.classList.remove('added-animation');
      }, 500);
    }
  }
}