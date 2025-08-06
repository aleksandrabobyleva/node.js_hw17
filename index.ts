// 1 Типизация функции с несколькими параметрами

function calculateTotal(
  price: number,
  quantity: number,
  discount: number = 0
): number {
  return price * quantity * (1 - discount / 100);
}
console.log(calculateTotal(100, 2, 10));

// 2 Использование Union типов

let id: string | number = "123";
function displayId(id: string | number): void {
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(id * 10);
  }
}
displayId(id);

// 3 Объявление и типизация массивов объектов

type Order = {
  orderId: string;
  amount: number;
  status: "pending" | "shipped" | "delivered";
};

const orders: Order[] = [
  { orderId: "1", amount: 100, status: "pending" },
  { orderId: "2", amount: 200, status: "shipped" },
  { orderId: "3", amount: 300, status: "delivered" },
  { orderId: "4", amount: 400, status: "pending" },
  { orderId: "5", amount: 500, status: "shipped" },
];

function filterOrdersByStatus(
  orders: Order[],
  status: "pending" | "shipped" | "delivered"
): Order[] {
  return orders.filter((order) => order.status === status);
}

console.log(filterOrdersByStatus(orders, "pending"));

// 4 Работа с кортежами и объектами

type ProductInfo = [string, number, number];

function updateStock(
  inventory: Record<string, number>,
  productInfo: ProductInfo
): Record<string, number> {
  const [name, , quantity] = productInfo;
  if (inventory[name]) {
    inventory[name] += quantity;
  } else {
    inventory[name] = quantity;
  }
  return inventory;
}
const inventory = { Laptop: 10 };
const newProduct: ProductInfo = ["Laptop", 1000, 5];

console.log(updateStock(inventory, newProduct));
