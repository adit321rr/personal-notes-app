import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // 1. Tambahkan import ini
import App from './App';

import './styles/style.css';

const root = createRoot(document.getElementById('root'));
root.render(
  // 2. Bungkus komponen <App /> dengan <BrowserRouter>
  <BrowserRouter>
    <App />
  </BrowserRouter>
);