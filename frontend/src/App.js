import './App.css';
import { useEffect, useState } from 'react';
import Header from './components/Header';
import ResourceFilter from './components/ResourceFilter';
import ResourceList from './components/ResourceList';
import Footer from './components/Footer';
import Banner from './components/Banner';
import Stats from './components/Stats';
import ErrorBoundary from './components/ErrorBoundary';
import { getResources } from './services/api';

function App() {
  const [resources, setResources] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Function to refresh resources data
  const refreshResources = () => {
    setRefreshTrigger(prev => prev + 1); // Increment to trigger useEffect
  };

  useEffect(() => {
    const fetchResources = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const data = await getResources(filter || null);
        setResources(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching resources:', error);
        setError('Failed to load resources. Please try again later.');
        setLoading(false);
      }
    };
    
    fetchResources();
  }, [filter, refreshTrigger]); // Also fetch when refreshTrigger changes

  return (
    <ErrorBoundary>
      <div style={{minHeight: '100vh'}} className="bg-gray-100 flex flex-col">
        <Header refreshResources={refreshResources} />
        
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
