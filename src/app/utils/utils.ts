export const cleanPrice = (priceString: string): number => {
  return parseFloat(priceString.replace('$', '').split('/')[0].replace(/,/g, '')) || 0;
};