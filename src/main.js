///Як пов’язані етапи

// createProduct()
//        ↓
// addProduct()
//        ↓
// findProduct()
//        ↓
// createOrderItem()
//        ↓
// store.createOrder()

///Етап 1 — Створення товару

function createProduct(name, price, quantity, tagsString) {
  const available = quantity > 0;

  const tags = tagsString.split(',');

  if (!tags.includes('popular')) {
    tags.push('popular');
  }

  return {
    name,
    price,
    quantity,
    available,
    tags,
  };
}

// console.log(createProduct('Навушники', 2500, 8, 'audio,wireless'));
// {
//   name: 'Навушники',
//   price: 2500,
//   quantity: 8,
//   available: true,
//   tags: ['audio', 'wireless', 'popular']
// }

//Етап 2 — Додавання товару до каталогу
const products = [];

function addProduct(products, name, price, quantity, tagsString) {
  const product = createProduct(name, price, quantity, tagsString);
  products.push(product);
  return product;
}

addProduct(products, 'Ноутбук', 32000, 4, 'tech,work');
addProduct(products, 'Навушники', 2500, 8, 'audio,wireless');
addProduct(products, 'Миша', 1200, 3, 'gaming');

console.log(products);
// [
//   {
//     name: 'Ноутбук',
//     price: 32000,
//     quantity: 4,
//     available: true,
//     tags: ['tech', 'work', 'popular']
//   },
//   {
//     name: 'Навушники',
//     price: 2500,
//     quantity: 8,
//     available: true,
//     tags: ['audio', 'wireless', 'popular']
//   },
//   {
//     name: 'Миша',
//     price: 1200,
//     quantity: 3,
//     available: true,
//     tags: ['gaming', 'popular']
//   }
// ]

//Етап 3 — Пошук товару

function findProduct(products, productName) {
  const productNameToLowerCase = productName.toLowerCase();
  for (const product of products) {
    if (product.name.toLowerCase() === productNameToLowerCase) {
      return product;
    }
  }
  return null;
}

// console.log(findProduct(products, 'НАВУШНИКИ'));
// {
//   name: 'Навушники',
//   price: 2500,
//   quantity: 8,
//   available: true,
//   tags: ['audio', 'wireless', 'popular']
// }

// console.log(findProduct(products, 'Клавіатура')); // null

//Етап 4 — Позиція замовлення

function createOrderItem(products, productName, orderedQuantity) {
  const foundProduct = findProduct(products, productName);
  if (!foundProduct) {
    return null;
  }

  if (orderedQuantity <= 0 || orderedQuantity > foundProduct.quantity) {
    return null;
  }

  foundProduct.quantity -= orderedQuantity;

  if (foundProduct.quantity <= 0) {
    foundProduct.available = false;
  }

  const total = foundProduct.price * orderedQuantity;

  return {
    name: foundProduct.name,
    price: foundProduct.price,
    quantity: orderedQuantity,
    total,
  };
}

console.log(createOrderItem(products, 'Навушники', 2));
// {
//   name: 'Навушники',
//   price: 2500,
//   quantity: 2,
//   total: 5000
// }

console.log(products);
// [
//   ...
//   {
//     name: 'Навушники',
//     price: 2500,
//     quantity: 6,
//     available: true,
//     tags: ['audio', 'wireless', 'popular']
//   },
//   ...
// ]

console.log(createOrderItem(products, 'Миша', 3));
// {
//   name: 'Миша',
//   price: 1200,
//   quantity: 3,
//   total: 3600
// }

console.log(products);
// [
//   ...
//   {
//     name: 'Миша',
//     price: 1200,
//     quantity: 0,
//     available: false,
//     tags: ['gaming', 'popular']
//   }
// ]

///Етап 5 — Створення замовлення

const store = {
  orders: [],
  products,

  createOrder(customer, ...requests) {
    const items = [];
    let total = 0;
    for (const request of requests) {
      const item = createOrderItem(
        this.products,
        request.productName,
        request.quantity
      );
      if (item === null) {
        continue;
      }
      items.push(item);
      total += item.total;
    }

    if (items.length === 0) {
      return null;
    }

    const order = {
      customer,
      items,
      total,
      status: 'new',
    };

    this.orders.push(order);
    return order;
  },
};

const order = store.createOrder(
  'Олена',
  { productName: 'Навушники', quantity: 2 },
  { productName: 'Миша', quantity: 1 }
);

console.log(order);
// {
//   customer: 'Олена',
//   items: [
//     {
//       name: 'Навушники',
//       price: 2500,
//       quantity: 2,
//       total: 5000
//     }
//   ],
//   total: 5000,
//   status: 'new'
// }

console.log(store.orders);
// [
//   {
//     customer: 'Олена',
//     items: [
//       {
//         name: 'Навушники',
//         price: 2500,
//         quantity: 2,
//         total: 5000,
//       },
//     ],
//     total: 5000,
//     status: 'new',
//   },
// ];

console.log(store.products);
// [
//   {
//     name: 'Ноутбук',
//     price: 32000,
//     quantity: 4,
//     available: true,
//     tags: ['tech', 'work', 'popular']
//   },
//   {
//     name: 'Навушники',
//     price: 2500,
//     quantity: 4,
//     available: true,
//     tags: ['audio', 'wireless', 'popular']
//   },
//   {
//     name: 'Миша',
//     price: 1200,
//     quantity: 0,
//     available: false,
//     tags: ['gaming', 'popular']
//   }
// ]
