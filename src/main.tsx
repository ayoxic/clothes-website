import React from 'react';
import ReactDOM from 'react-dom/client';
import { ToonHubHero } from './ToonHubHero';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ToonHubHero />
  </React.StrictMode>,
);
