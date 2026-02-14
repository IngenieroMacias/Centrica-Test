import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
  standalone: true 
})
export class DiscountPipe implements PipeTransform {
  
  transform(
    originalPrice: number | null | undefined, 
    discountPercentage: number
  ): number {
    if (!originalPrice || discountPercentage <= 0 || discountPercentage > 100) {
      return 0;
    }
    
    const discount = (originalPrice * discountPercentage) / 100;
    return Math.round(discount);
  }
}