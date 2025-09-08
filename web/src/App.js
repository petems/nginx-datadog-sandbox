import React, { useState } from 'react';
import { datadogRum } from '@datadog/browser-rum';
import './App.css';

function App() {
  const [result, setResult] = useState('Give it a try!');
  const [loading, setLoading] = useState(false);

  async function feelingLucky() {
    setLoading(true);
    
    // Add custom RUM action
    datadogRum.addAction('api_call_started', { endpoint: '/api/random' });
    
    try {
      const res = await fetch('/api/random', { 
        headers: { 'x-demo': 'lucky' }
      });
      const text = await res.text();
      let data; 
      try { 
        data = JSON.parse(text); 
      } catch { 
        data = { raw: text }; 
      }
      
      const response = JSON.stringify({ status: res.status, data }, null, 2);
      setResult(response);
      
      // Add RUM context about the API call
      datadogRum.addAction('api_call_completed', { 
        endpoint: '/api/random',
        status: res.status,
        success: res.ok 
      });
      
    } catch (e) {
      const errorMsg = 'Error: ' + (e.message || String(e));
      setResult(errorMsg);
      
      // Report error to RUM
      datadogRum.addError(e, {
        endpoint: '/api/random',
        context: 'api_call_failed'
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Nginx MFE Datadog Sandbox</h1>
        <p>Full React Application with Datadog RUM & APM Trace Correlation</p>
      </header>
      <main className="App-main">
        <div className="card">
          <h2 className="title">I'm feeling lucky</h2>
          <p className="muted">
            Tap the button to call /api/random and generate traces that correlate between frontend RUM and backend APM.
          </p>
          <button 
            onClick={feelingLucky} 
            disabled={loading}
            className="lucky-button"
          >
            {loading ? 'Working…' : "I'm feeling lucky"}
          </button>
          <div className="result-container">
            <pre className="result">{result}</pre>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;