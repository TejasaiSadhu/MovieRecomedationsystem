import React, { useState, useEffect } from 'react';
import { testBackendConnection } from '../../utils/connectionTest';
import './ConnectionStatus.css';

const ConnectionStatus = () => {
  const [status, setStatus] = useState('checking');
  const [message, setMessage] = useState('');

  useEffect(() => {
    checkConnection();
    // Check every 10 seconds
    const interval = setInterval(checkConnection, 10000);
    return () => clearInterval(interval);
  }, []);

  const checkConnection = async () => {
    const result = await testBackendConnection();
    setStatus(result.success ? 'connected' : 'disconnected');
    setMessage(result.message);
  };

  if (status === 'checking') {
    return (
      <div className="connection-status checking">
        <span>🔄 Checking backend connection...</span>
      </div>
    );
  }

  if (status === 'disconnected') {
    return (
      <div className="connection-status disconnected">
        <span>⚠️ Backend not connected: {message}</span>
        <button onClick={checkConnection} className="retry-btn">Retry</button>
      </div>
    );
  }

  return null; // Don't show anything if connected
};

export default ConnectionStatus;
