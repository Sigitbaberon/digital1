
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ConfigurationBuilder } from './components/ConfigurationBuilder';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);

const AppRouter: React.FC = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const configData = urlParams.get('c'); // Use 'c' for compressed config

  if (configData) {
    // If config data exists in URL, show the wedding invitation
    return <App configData={configData} />;
  } else {
    // Otherwise, show the builder form to create a new invitation
    return <ConfigurationBuilder />;
  }
};

root.render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>
);