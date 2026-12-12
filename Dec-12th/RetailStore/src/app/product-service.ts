import { Service } from '@angular/core';

@Service()
export class ProductService {

  products = [
    {
      id: 101, name: 'iPhone 15', brand: 'Apple', category: 'Mobiles',
      price: 69900, originalPrice: 79900, discountPercent: 13,
      rating: 4.6, reviewCount: '8.2K',
      colors: ['#222222', '#f5e1d8', '#9ecbe8', '#d9e8a8'],
      isLimitedDeal: true, isPrime: true, deliveryText: 'Fri, 18 Dec',
      image: 'https://picsum.photos/seed/iphone15/400/400'
    },
    {
      id: 102, name: 'Galaxy S24', brand: 'Samsung', category: 'Mobiles',
      price: 74999, originalPrice: 89999, discountPercent: 17,
      rating: 4.5, reviewCount: '5.1K',
      colors: ['#222222', '#b0a8d6', '#e6c76b', '#9e9e9e'],
      isLimitedDeal: false, isPrime: true, deliveryText: 'Tomorrow 8 am - 12 pm',
      image: 'https://picsum.photos/seed/galaxys24/400/400'
    },
    {
      id: 103, name: 'MacBook Air M2', brand: 'Apple', category: 'Electronics',
      price: 94900, originalPrice: 114900, discountPercent: 17,
      rating: 4.7, reviewCount: '3.4K',
      colors: ['#9e9e9e', '#222222', '#e8dcc8'],
      isLimitedDeal: true, isPrime: true, deliveryText: 'Fri, 18 Dec',
      image: 'https://picsum.photos/seed/macbookair/400/400'
    },
    {
      id: 104, name: 'WH-1000XM5 Headphones', brand: 'Sony', category: 'Accessories',
      price: 26990, originalPrice: 34990, discountPercent: 23,
      rating: 4.5, reviewCount: '2.9K',
      colors: ['#222222', '#d8d4cc'],
      isLimitedDeal: false, isPrime: true, deliveryText: 'Tomorrow 8 am - 12 pm',
      image: 'https://picsum.photos/seed/sonyheadphones/400/400'
    },
    {
      id: 105, name: 'OnePlus 12', brand: 'OnePlus', category: 'Mobiles',
      price: 64999, originalPrice: 69999, discountPercent: 7,
      rating: 4.4, reviewCount: '4.3K',
      colors: ['#222222', '#2e7d32'],
      isLimitedDeal: false, isPrime: true, deliveryText: 'Fri, 18 Dec',
      image: 'https://picsum.photos/seed/oneplus12/400/400'
    },
    {
      id: 106, name: 'Redmi Note 13 Pro', brand: 'Xiaomi', category: 'Mobiles',
      price: 23999, originalPrice: 29999, discountPercent: 20,
      rating: 4.3, reviewCount: '15K',
      colors: ['#222222', '#7b5cd6', '#d8d4cc'],
      isLimitedDeal: true, isPrime: false, deliveryText: 'Fri, 18 Dec',
      image: 'https://picsum.photos/seed/redminote13/400/400'
    },
    {
      id: 107, name: 'Pixel 8', brand: 'Google', category: 'Mobiles',
      price: 58999, originalPrice: 75999, discountPercent: 22,
      rating: 4.4, reviewCount: '1.6K',
      colors: ['#222222', '#d8d4cc', '#7fb7d9'],
      isLimitedDeal: false, isPrime: true, deliveryText: 'Tomorrow 8 am - 12 pm',
      image: 'https://picsum.photos/seed/pixel8/400/400'
    },
    {
      id: 108, name: 'Pavilion 15', brand: 'HP', category: 'Electronics',
      price: 55000, originalPrice: 72000, discountPercent: 24,
      rating: 4.3, reviewCount: '2.5K',
      colors: ['#9e9e9e', '#222222'],
      isLimitedDeal: true, isPrime: true, deliveryText: 'Fri, 18 Dec',
      image: 'https://picsum.photos/seed/hppavilion/400/400'
    },
    {
      id: 109, name: 'Inspiron 14', brand: 'Dell', category: 'Electronics',
      price: 48000, originalPrice: 62000, discountPercent: 23,
      rating: 4.2, reviewCount: '1.9K',
      colors: ['#9e9e9e', '#1a237e'],
      isLimitedDeal: false, isPrime: false, deliveryText: 'Fri, 18 Dec',
      image: 'https://picsum.photos/seed/dellinspiron/400/400'
    },
    {
      id: 110, name: 'UltraGear Gaming Monitor', brand: 'LG', category: 'Electronics',
      price: 14500, originalPrice: 19000, discountPercent: 24,
      rating: 4.4, reviewCount: '934',
      colors: ['#222222'],
      isLimitedDeal: false, isPrime: true, deliveryText: 'Tomorrow 8 am - 12 pm',
      image: 'https://picsum.photos/seed/lgmonitor/400/400'
    },
    {
      id: 111, name: 'iPad 10th Gen', brand: 'Apple', category: 'Electronics',
      price: 33900, originalPrice: 39900, discountPercent: 15,
      rating: 4.6, reviewCount: '2.2K',
      colors: ['#d8d4cc', '#e8607a', '#7fb7d9', '#f2d24b'],
      isLimitedDeal: false, isPrime: true, deliveryText: 'Fri, 18 Dec',
      image: 'https://picsum.photos/seed/ipad10/400/400'
    },
    {
      id: 112, name: 'Watch SE', brand: 'Apple', category: 'Electronics',
      price: 24900, originalPrice: 29900, discountPercent: 17,
      rating: 4.5, reviewCount: '1.4K',
      colors: ['#222222', '#d8d4cc', '#1a237e'],
      isLimitedDeal: true, isPrime: true, deliveryText: 'Tomorrow 8 am - 12 pm',
      image: 'https://picsum.photos/seed/applewatchse/400/400'
    },
    {
      id: 113, name: 'AirPods Pro', brand: 'Apple', category: 'Accessories',
      price: 20900, originalPrice: 26900, discountPercent: 22,
      rating: 4.6, reviewCount: '9.7K',
      colors: ['#f5f5f5'],
      isLimitedDeal: true, isPrime: true, deliveryText: 'Fri, 18 Dec',
      image: 'https://picsum.photos/seed/airpodspro/400/400'
    },
    {
      id: 114, name: 'MX Keys Keyboard', brand: 'Logitech', category: 'Accessories',
      price: 9500, originalPrice: 12000, discountPercent: 21,
      rating: 4.6, reviewCount: '3.2K',
      colors: ['#222222', '#eeeeee'],
      isLimitedDeal: false, isPrime: true, deliveryText: 'Tomorrow 8 am - 12 pm',
      image: 'https://picsum.photos/seed/mxkeys/400/400'
    },
    {
      id: 115, name: 'M331 Silent Mouse', brand: 'Logitech', category: 'Accessories',
      price: 800, originalPrice: 1600, discountPercent: 50,
      rating: 4.4, reviewCount: '12K',
      colors: ['#222222', '#eeeeee', '#2874f0'],
      isLimitedDeal: true, isPrime: true, deliveryText: 'Fri, 18 Dec',
      image: 'https://picsum.photos/seed/logitechm331/400/400'
    },
    {
      id: 116, name: 'Airdopes 141', brand: 'boAt', category: 'Accessories',
      price: 1299, originalPrice: 4490, discountPercent: 71,
      rating: 4.1, reviewCount: '210K',
      colors: ['#222222', '#d81b60', '#1a237e', '#2e7d32'],
      isLimitedDeal: true, isPrime: false, deliveryText: 'Fri, 18 Dec',
      image: 'https://picsum.photos/seed/boatairdopes/400/400'
    },
    {
      id: 117, name: 'Flip 6 Speaker', brand: 'JBL', category: 'Accessories',
      price: 8999, originalPrice: 11999, discountPercent: 25,
      rating: 4.5, reviewCount: '6.8K',
      colors: ['#222222', '#d81b60', '#2874f0', '#f2d24b'],
      isLimitedDeal: false, isPrime: true, deliveryText: 'Tomorrow 8 am - 12 pm',
      image: 'https://picsum.photos/seed/jblflip6/400/400'
    },
    {
      id: 118, name: 'ColorFit Pro 4', brand: 'Noise', category: 'Electronics',
      price: 3999, originalPrice: 7999, discountPercent: 50,
      rating: 4.1, reviewCount: '5.4K',
      colors: ['#222222', '#1a237e', '#d81b60'],
      isLimitedDeal: true, isPrime: true, deliveryText: 'Fri, 18 Dec',
      image: 'https://picsum.photos/seed/noisecolorfit/400/400'
    },
    {
      id: 119, name: 'Galaxy Tab S9 FE', brand: 'Samsung', category: 'Electronics',
      price: 29999, originalPrice: 44999, discountPercent: 33,
      rating: 4.3, reviewCount: '870',
      colors: ['#9e9e9e', '#b0a8d6', '#7fd9c4'],
      isLimitedDeal: false, isPrime: true, deliveryText: 'Fri, 18 Dec',
      image: 'https://picsum.photos/seed/galaxytab/400/400'
    },
    {
      id: 120, name: 'Echo Dot 5th Gen', brand: 'Amazon', category: 'Electronics',
      price: 4499, originalPrice: 5499, discountPercent: 18,
      rating: 4.4, reviewCount: '22K',
      colors: ['#222222', '#d8d4cc', '#2874f0'],
      isLimitedDeal: false, isPrime: true, deliveryText: 'Tomorrow 8 am - 12 pm',
      image: 'https://picsum.photos/seed/echodot/400/400'
    }
  ];

  getProducts() {
    return this.products;
  }

  getProductById(productId: number) {
    return this.products.find(product => product.id === productId);
  }

  getProductByIdAndName(productId: number, productName: string) {
    return this.products.find(
      product => product.id === productId && product.name === productName
    );
  }

  searchProducts(searchText: string) {
    const lowerCaseSearchText = searchText.toLowerCase();

    return this.products.filter(product =>
      product.name.toLowerCase().includes(lowerCaseSearchText) ||
      product.brand.toLowerCase().includes(lowerCaseSearchText) ||
      product.category.toLowerCase().includes(lowerCaseSearchText)
    );
  }

  getStars(rating: number) {
    const filledStarCount = Math.round(rating);

    return '★'.repeat(filledStarCount) + '☆'.repeat(5 - filledStarCount);
  }

}