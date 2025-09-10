import React, { useState } from 'react';

const UpdateRemark = () => {
  const [configId, setConfigId] = useState('');
  const [remark, setRemark] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!configId.trim()) {
      setError('Please enter a configuration ID');
      return;
    }

    if (!remark.trim()) {
      setError('Please enter a remark');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const response = await fetch(`/api/configurations/${configId.trim()}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          remark: remark.trim()
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setMessage(data.message || 'Update successful');
      
      // Clear form on success
      setConfigId('');
      setRemark('');
    } catch (err) {
      setError(`Error updating remark: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Task 2: Update Remark</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="configIdUpdate">Configuration ID:</label>
          <input
            type="text"
            id="configIdUpdate"
            value={configId}
            onChange={(e) => setConfigId(e.target.value)}
            placeholder="Enter configuration ID to update"
            disabled={loading}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="remarkText">Remark:</label>
          <textarea
            id="remarkText"
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
            placeholder="Enter your remark here (e.g., I am done with task)"
            disabled={loading}
          />
        </div>
        
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Updating...' : 'Submit'}
        </button>
      </form>

      {error && <div className="error">{error}</div>}
      
      {message && (
        <div className="success">
          <strong>Success:</strong> {message}
        </div>
      )}
    </div>
  );
};

export default UpdateRemark;
