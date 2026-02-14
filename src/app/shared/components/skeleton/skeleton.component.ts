import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skeleton.component.html',
  styleUrls: ['./skeleton.component.scss'],
})
export class SkeletonComponent {
  @Input() type: 'text' | 'image' | 'rect' | 'card' | 'circle' | 'button' | 'cart' | 'product' =
    'text';
  @Input() size: 'xs'  | 'sm' | 'md' | 'lg' | 'xl' = 'md';

  @Input() width: string = '100%';

  @Input() height: string = 'auto';

  @Input() count: number = 1;

  @Input() shape: 'rect' | 'circle' | 'rounded' = 'rect';

  @Input() animated: boolean = true;

  @Input() variant: 'light' | 'medium' | 'dark' = 'light';

  get items(): number[] {
    return Array(this.count)
      .fill(0)
      .map((_, i) => i);
  }

  get skeletonClasses(): string {
    const classes = ['skeleton'];

    if (this.animated) classes.push('skeleton-animated');
    classes.push(`skeleton-${this.variant}`);
    classes.push(`skeleton-${this.shape}`);

    return classes.join(' ');
  }

  get skeletonStyles(): any {
    return {
      width: this.width,
      height: this.height,
      '--skeleton-width': this.width,
      '--skeleton-height': this.height,
    };
  }
}
