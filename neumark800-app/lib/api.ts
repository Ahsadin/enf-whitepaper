import Constants from 'expo-constants';

const apiBaseUrl = Constants.expoConfig?.extra?.apiBaseUrl ?? '';

export type Product = {
  id: number;
  name: string;
  price: number;
  description?: string;
  images?: { src: string }[];
  attributes?: { name: string; options: string[] }[];
};

export const fetchCategories = async () => {
  const res = await fetch(`${apiBaseUrl}/categories`);
  if (!res.ok) throw new Error('Unable to load categories');
  return res.json();
};

export const fetchProducts = async (category: 'food' | 'grocery') => {
  const res = await fetch(`${apiBaseUrl}/products?category=${category}`);
  if (!res.ok) throw new Error('Unable to load products');
  return res.json();
};

export const fetchProduct = async (id: number) => {
  const res = await fetch(`${apiBaseUrl}/product/${id}`);
  if (!res.ok) throw new Error('Unable to load product');
  return res.json();
};

export const postOrder = async (payload: unknown) => {
  const res = await fetch(`${apiBaseUrl}/order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Unable to place order');
  return res.json();
};

export const fetchOrderStatus = async (id: number) => {
  const res = await fetch(`${apiBaseUrl}/order/${id}`);
  if (!res.ok) throw new Error('Unable to load order');
  return res.json();
};

export const registerPushToken = async (token: string) => {
  await fetch(`${apiBaseUrl}/push/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token }),
  });
};

export const sendTestPush = async (token: string) => {
  await fetch(`${apiBaseUrl}/push/send`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token, title: 'Neumark 800', body: 'Testbenachrichtigung' }),
  });
};
