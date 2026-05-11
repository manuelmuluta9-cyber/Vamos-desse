import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Simple global error reporting for production debugging
window.onerror = function(message, source, lineno, colno, error) {
  console.error("Global Error:", message, error);
  // We can show a fallback UI if needed, but for now we just log it
};

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
} else {
  console.error("Root element not found");
}
