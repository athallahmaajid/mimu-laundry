export const ORDERS_STORAGE_KEY = "bersih-studio-orders";
export const EXPENSES_STORAGE_KEY = "bersih-studio-expenses";

export const createId = (prefix) => `${prefix}-${Date.now().toString().slice(-7)}`;
