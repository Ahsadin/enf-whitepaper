# Neumark 800 Mobile App (Expo)

React Native app for "Neumark 800 – Essen. Einkaufen. Erleben." built with Expo Router and TypeScript.

## Prerequisites
- Node.js 18+
- Expo CLI (`npm i -g expo-cli`) recommended

## Setup
```bash
cd neumark800-app
npm install
npm start
```
The app reads `apiBaseUrl` from `app.json` (`expo.extra.apiBaseUrl`). For local development point this to the Express proxy (e.g., `http://localhost:4000`).

## Features
- Category-driven browsing for food and grocery
- Shared cart with extras, spice/notes, and checkout that posts to backend `/order`
- Order status view using last order ID
- Push notification opt-in via `expo-notifications` with token registration to backend `/push/register`
- Legal pages: Impressum & Datenschutzerklärung accessible in-app

## Security Notes
- The mobile app never stores WooCommerce credentials; it communicates only with the backend proxy.
