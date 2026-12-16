
import { findAllOrders, findOrderById } from "./orders-db.js";

// 1. Load all orders from the database.
export async function loadOrders() {
  const orders = await findAllOrders();
  return orders;
}

// 2. Return only paid orders from Alexandria.
export function myOrders(orders) {
  return orders.filter(
    order => order.city === "Alexandria" && order.status === "paid"
  );
}

// 3. Calculate the total number of items.
export function summarize(orders) {
  return orders.reduce((total, order) => total + order.quantity, 0);
}

// 4. Find one order and return its description.
// If it does not exist, return an error message instead.
export async function describeOrder(id) {
  try {
    const order = await findOrderById(id);
    return `${order.student}: ${order.item} x${order.quantity}`;
  } catch (error) {
    return `Could not find order ${id}`;
  }
}

// 5. Keep only student and city, then convert to JSON.
export function toJsonLines(orders) {
  const simplifiedOrders = orders.map(order => ({
    student: order.student,
    city: order.city
  }));

  return JSON.stringify(simplifiedOrders);
}
