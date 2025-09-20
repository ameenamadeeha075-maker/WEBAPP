export interface MarketItem {
  id: string;
  name: string;
  category: 'pulses' | 'vegetables';
  price: number;
  unit: string;
  quantity: string;
  description?: string;
}

export const marketPrices: MarketItem[] = [
  // Pulses
  { id: '1', name: 'Green Peas', category: 'pulses', price: 20.00, unit: '500 gm', quantity: '500 gm' },
  { id: '2', name: 'Chana Dal', category: 'pulses', price: 282.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '3', name: 'Dal Mash', category: 'pulses', price: 115.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '4', name: 'Green Moong Dal', category: 'pulses', price: 140.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '5', name: 'Chick Peas', category: 'pulses', price: 110.00, unit: '500 gm', quantity: '500 gm' },
  { id: '6', name: 'Masoor Dal', category: 'pulses', price: 55.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '7', name: 'Toor Dal', category: 'pulses', price: 150.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '8', name: 'Urad Dal', category: 'pulses', price: 91.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '9', name: 'Yellow Peas', category: 'pulses', price: 48.00, unit: '500 gm', quantity: '500 gm' },
  { id: '10', name: 'Rajma', category: 'pulses', price: 145.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '11', name: 'White Beans', category: 'pulses', price: 42.00, unit: '500 gm', quantity: '500 gm' },
  { id: '12', name: 'Black-eyed Beans', category: 'pulses', price: 144.00, unit: '500 gm', quantity: '500 gm' },
  { id: '13', name: 'Split Green Gram', category: 'pulses', price: 88.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '14', name: 'Black Gram', category: 'pulses', price: 91.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '15', name: 'Pigeon Peas', category: 'pulses', price: 430.00, unit: '1 Kg', quantity: '1 Kg' },
  
  // Vegetables
  { id: '16', name: 'Pumpkin', category: 'vegetables', price: 20.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '17', name: 'Broccoli', category: 'vegetables', price: 282.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '18', name: 'Thalana Batu', category: 'vegetables', price: 115.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '19', name: 'Snake Gourd', category: 'vegetables', price: 140.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '20', name: 'Dambala', category: 'vegetables', price: 110.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '21', name: 'Ladies Fingers', category: 'vegetables', price: 55.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '22', name: 'Bee Safe Carrot', category: 'vegetables', price: 150.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '23', name: 'Japanese Cucumber', category: 'vegetables', price: 91.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '24', name: 'Gotukola', category: 'vegetables', price: 48.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '25', name: 'Good Harvest Tomato', category: 'vegetables', price: 145.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '26', name: 'Spring Onion', category: 'vegetables', price: 42.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '27', name: 'Luffa', category: 'vegetables', price: 144.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '28', name: 'Cucumber', category: 'vegetables', price: 88.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '29', name: 'Long Raddish', category: 'vegetables', price: 91.00, unit: '1 Kg', quantity: '1 Kg' },
  { id: '30', name: 'Raw Peanuts', category: 'vegetables', price: 430.00, unit: '1 Kg', quantity: '1 Kg' },
];

export const getMarketStats = () => {
  const pulses = marketPrices.filter(item => item.category === 'pulses');
  const vegetables = marketPrices.filter(item => item.category === 'vegetables');
  
  const allPrices = marketPrices.map(item => item.price);
  const averagePrice = allPrices.reduce((sum, price) => sum + price, 0) / allPrices.length;
  const minPrice = Math.min(...allPrices);
  const maxPrice = Math.max(...allPrices);
  
  return {
    totalItems: marketPrices.length,
    pulsesCount: pulses.length,
    vegetablesCount: vegetables.length,
    averagePrice: averagePrice,
    minPrice: minPrice,
    maxPrice: maxPrice,
    mostExpensive: marketPrices.find(item => item.price === maxPrice),
    cheapest: marketPrices.find(item => item.price === minPrice)
  };
};
