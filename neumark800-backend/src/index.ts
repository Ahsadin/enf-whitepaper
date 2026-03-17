import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import axios from 'axios';
import { Expo } from 'expo-server-sdk';

const app = express();
app.use(cors());
app.use(express.json());

const expo = new Expo();
const port = process.env.PORT || 4000;
const wcBaseUrl = process.env.WC_BASE_URL;
const wcAuth = {
  username: process.env.WC_CONSUMER_KEY || '',
  password: process.env.WC_CONSUMER_SECRET || '',
};

if (!wcBaseUrl || !wcAuth.username || !wcAuth.password) {
  console.warn('WooCommerce credentials are missing. API calls will fail until configured.');
}

const wooClient = axios.create({
  baseURL: wcBaseUrl,
  auth: wcAuth,
});

app.get('/categories', async (_req, res) => {
  try {
    const { data } = await wooClient.get('/products/categories');
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to load categories' });
  }
});

app.get('/products', async (req, res) => {
  try {
    const { category } = req.query;
    const { data } = await wooClient.get('/products', {
      params: { category },
    });
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to load products' });
  }
});

app.get('/product/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data } = await wooClient.get(`/products/${id}`);
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to load product' });
  }
});

app.post('/order', async (req, res) => {
  try {
    const { data } = await wooClient.post('/orders', req.body);
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to create order' });
  }
});

app.get('/order/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data } = await wooClient.get(`/orders/${id}`);
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to load order' });
  }
});

const pushTokens = new Set<string>();

app.post('/push/register', (req, res) => {
  const token = req.body?.token;
  if (!token) return res.status(400).json({ message: 'token missing' });
  pushTokens.add(token);
  res.json({ message: 'registered' });
});

app.post('/push/send', async (req, res) => {
  const token = req.body?.token;
  const title = req.body?.title ?? 'Neumark 800';
  const body = req.body?.body ?? 'Push-Nachricht';
  const tokens = token ? [token] : Array.from(pushTokens);
  const messages = tokens.map((t) => ({ to: t, sound: 'default', title, body }));
  try {
    const chunks = expo.chunkPushNotifications(messages);
    for (const chunk of chunks) {
      await expo.sendPushNotificationsAsync(chunk);
    }
    res.json({ message: 'sent', count: messages.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to send push' });
  }
});

app.listen(port, () => {
  console.log(`Neumark 800 backend running on port ${port}`);
});
