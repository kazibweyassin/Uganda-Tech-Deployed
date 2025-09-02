import './App.css';
import { useEffect, useState } from 'react';
import Header from './components/Header';
import ResourceFilter from './components/ResourceFilter';
import ResourceList from './components/ResourceList';
import Footer from './components/Footer';
import Banner from './components/Banner';
import Stats from './components/Stats';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  const [resources, setResources] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    
    const url = 'http://localhost:4000/api/resources' + (filter ? `?type=${filter}` : '');
    
    fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        setResources(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching resources:', error);
        setError('Failed to load resources. Please try again later.');
        setLoading(false);
      });
  }, [filter]);

  return (
    <ErrorBoundary>
      <div style={{minHeight: '100vh'}} className="bg-gray-100 flex flex-col">
        <Header />
        
        <main style={{maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem', flexGrow: 1}}>
          <Banner />
          
          {error ? (
            <div style={{
              backgroundColor: '#FEE2E2', 
              borderLeftWidth: '4px',
              borderColor: '#EF4444',
              color: '#B91C1C',
              padding: '1rem',
              marginBottom: '1.5rem'
            }} role="alert">
              <p>{error}</p>
            </div>
          ) : (
            <>
              {!loading && <Stats resources={resources} />}
              <ResourceFilter filter={filter} setFilter={setFilter} />
              <ResourceList resources={resources} loading={loading} />
            </>
          )}
        </main>
        
        <Footer />
      </div>
    </ErrorBoundary>
  );
}


export default App;
