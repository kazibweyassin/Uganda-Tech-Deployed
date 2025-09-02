import logo from './logo.svg';
import './App.css';
import { useEffect, useState} from 'react';

function App() {
  const [resources, setResources] = useState([]);
  const [filter, setFilter] = useState('');

  useEffect(() =>{
    const url = 'http://localhost:4000/api/resources' + (filter ? `?type=${filter}` : '');
    fetch(url)
        .then(response => response.json())
        .then(data => setResources(data))
        .catch(error => console.error('Error fetching resources:', error));
  }, [filter]);

  return (
<div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Uganda Tech Resources</h1>
      <div style={{ marginBottom: 10 }}>
        <label>Filter: </label>
        <select onChange={e => setFilter(e.target.value)} value={filter}>
          <option value="">All</option>
          <option value="job">Jobs</option>
          <option value="tutorial">Tutorials</option>
          <option value="meetup">Meetups</option>
        </select>
      </div>

      <ul>
        {resources.map(r => (
          <li key={r.id} style={{ marginBottom: 8 }}>
            <strong>[{r.type}]</strong> <a href={r.url} target="_blank" rel="noreferrer">{r.title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}


export default App;
