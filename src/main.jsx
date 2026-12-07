import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles.css';

async function enableMocking() {
  const { worker } = await import('./mock/browser.js');
  const swUrl = `${import.meta.env.BASE_URL}mockServiceWorker.js`;
  return worker.start({
    serviceWorker: { url: swUrl },
    onUnhandledRequest: 'bypass',
  });
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <HashRouter>
        <App />
      </HashRouter>
    </React.StrictMode>
  );
});