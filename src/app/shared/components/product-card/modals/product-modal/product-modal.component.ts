import { ChangeDetectionStrategy, Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-product-modal',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule, MatTooltipModule],
  templateUrl: './product-modal.component.html',
  styleUrls: ['./product-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductModalComponent {
  range = [1, 2, 3, 4, 5];
  currentImage: string;
  selectedImage: string = '';

  constructor(
    @Inject(MAT_DIALOG_DATA) public product: any,
    private dialogRef: MatDialogRef<ProductModalComponent>,
  ) {
    this.currentImage = product.image;
  }

  onClose(): void {
    this.dialogRef.close();
  }

  onAddToCart(): void {
    this.dialogRef.close({ action: 'addToCart', product: this.product });
  }

  changeMainImage(image: string): void {
    this.currentImage = image;
  }

  onImageError(event: ErrorEvent): void {
    const target = event.target as HTMLImageElement;
    target.src = 'assets/images/placeholder.jpg';
  }

  getAllImages(): string[] {
    const images = [this.product.imageUrl];
    if (this.product.additionalImages?.length) {
      images.push(...this.product.additionalImages);
    }
    return images;
  }

  selectImage(image: string) {
    this.selectedImage = image;
  }

  isSelectedImage(image: string): boolean {
    return this.selectedImage === image || (!this.selectedImage && image === this.product.image);
  }

  trackByImage(index: number, image: string): number {
    return index;
  }

  trackByStar(index: number, star: number): number {
    return star;
  }

  trackByFeature(index: number, feature: string): string {
    return feature;
  }

  trackBySpec(index: number, spec: string): number {
    return index;
  }
}
