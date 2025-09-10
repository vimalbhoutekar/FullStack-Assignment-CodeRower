import React, { useState } from 'react';

const FetchConfiguration = () => {
  const [configId, setConfigId] = useState('');
  const [configData, setConfigData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!configId.trim()) {
      setError('Please enter a configuration ID');
      return;
    }

    setLoading(true);
    setError('');
    setConfigData(null);

    try {
      const response = await fetch(`/api/configurations/${configId.trim()}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setConfigData(data);
    } catch (err) {
      setError(`Error fetching configuration: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const formatArrayDisplay = (array) => {
    return JSON.stringify(array, null, 2);
  };

  return (
    <div className="page">
      <h2>Task 1: Fetch Configuration</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="configId">Configuration ID:</label>
          <input
            type="text"
            id="configId"
            value={configId}
            onChange={(e) => setConfigId(e.target.value)}
            placeholder="Enter configuration ID (e.g., qwertyuiop)"
            disabled={loading}
          />
        </div>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Fetching...' : 'Submit'}
        </button>
      </form>

      {error && <div className="error">{error}</div>}

      {configData && (
        <div className="output">
          <h3>Configuration Data:</h3>
          <div className="array-display">
            {formatArrayDisplay(configData)}
          </div>
          <div style={{ marginTop: '15px' }}>
            <strong>Array Structure:</strong>
            <ul>
              {configData.map((row, index) => (
                <li key={index}>
                  Row {index + 1}: [{row.join(', ')}]
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default FetchConfiguration;
