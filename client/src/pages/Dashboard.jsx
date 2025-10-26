import React, { useState, useEffect } from 'react';
import Container from '../components/Container';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import './Dashboard.css';

function Dashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/data');
      const result = await response.json();
      setData(result);
      setError(null);
    } catch (err) {
      setError('Failed to fetch data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchData();
  };

  return (
    <Container>
      <Header title="Auth0 Authorization Dashboard" />
      <div className="dashboard-actions">
        <Button onClick={handleRefresh} disabled={loading}>
          {loading ? 'Loading...' : 'Refresh'}
        </Button>
      </div>
      {error && <div className="error-message">{error}</div>}
      <div className="dashboard-content">
        {data.length > 0 ? (
          data.map((item) => (
            <Card key={item.id} title={item.title} content={item.content} />
          ))
        ) : (
          !loading && <p>No data available</p>
        )}
      </div>
    </Container>
  );
}

export default Dashboard;
