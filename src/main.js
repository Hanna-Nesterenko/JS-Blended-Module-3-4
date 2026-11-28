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

console.log(createProduct('Навушники', 2500, 8, 'audio,wireless'));
// {
//   name: 'Навушники',
//   price: 2500,
//   quantity: 8,
//   available: true,
//   tags: ['audio', 'wireless', 'popular']
// }
