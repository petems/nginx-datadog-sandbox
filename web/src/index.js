import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { datadogRum } from '@datadog/browser-rum';

// Initialize Datadog RUM with trace correlation
datadogRum.init({
  applicationId: process.env.REACT_APP_DD_APPLICATION_ID || 'YOUR_RUM_APP_ID',
  clientToken: process.env.REACT_APP_DD_CLIENT_TOKEN || 'YOUR_RUM_CLIENT_TOKEN',
  site: process.env.REACT_APP_DD_SITE || 'datadoghq.com',
  service: 'feeling-lucky-ui',
  env: process.env.REACT_APP_DD_ENV || 'dev',
  version: '0.1.0',
  sessionSampleRate: 100,
  sessionReplaySampleRate: 100,
  trackUserInteractions: true,
  trackResources: true,
  trackLongTasks: true,
  defaultPrivacyLevel: 'mask-user-input',
  // Enable trace correlation with backend
  allowedTracingUrls: [
    url => url.startsWith('http://localhost'),
    url => url.startsWith('http://localhost:3000'),
    url => url.startsWith('http://localhost:8888'),
    url => new URL(url).origin === window.location.origin,
    url => url.includes('/api/'),
  ],
});

// Start session replay
datadogRum.startSessionReplayRecording();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);