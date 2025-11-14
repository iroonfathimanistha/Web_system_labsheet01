const products = [
  {name: "Keyboard", price: 2500, qty: 2},
  {name: "Mouse", price: 1500, qty: 3},
  {name: "Monitor", price: 22000, qty: 1}
];

// total = sum(price × qty)
const totalValue = products.reduce((total, item) =>
  total + (item.price * item.qty), 0);

console.log("Total Value:", totalValue);
