import { useState, useEffect } from 'react';
import MapView from './components/MapView';
import CafeList from './components/CafeList';
import { supabase } from './supabaseClient';
import './App.css';

function App() {
  const [cafes, setCafes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchCafes();
  }, []);

  async function fetchCafes() {
    const { data, error } = await supabase.from('cafes').select('*').order('city');
    if (error) console.error('Error fetching cafes:', error);
    else setCafes(data);
    setLoading(false);
  }

  async function toggleVisited(id) {
    const cafe = cafes.find((c) => c.id === id);
    const newVisited = !cafe.visited;
    setCafes((prev) => prev.map((c) => (c.id === id ? { ...c, visited: newVisited } : c)));
    const { error } = await supabase.from('cafes').update({ visited: newVisited }).eq('id', id);
    if (error) console.error('Error updating cafe:', error);
  }

  function handlePhotoUploaded(id, url) {
    setCafes((prev) => prev.map((c) => (c.id === id ? { ...c, shirt_photo_url: url } : c)));
  }

  async function addManualCafe({ region, country, city, status, lat, lng }) {
    const id = `manual-${Date.now()}`;
    const newCafe = {
      id,
      region,
      country,
      city,
      lat,
      lng,
      visited: true,
      status,
      manually_added: true,
    };
    const { error } = await supabase.from('cafes').insert(newCafe);
    if (error) {
      console.error('Error adding cafe:', error);
      return;
    }
    setCafes((prev) => [...prev, newCafe]);
  }

  if (loading) return <p style={{ textAlign: 'center' }}>Loading...</p>;

  const filtered = cafes.filter((c) =>
    c.city.toLowerCase().includes(search.toLowerCase()) ||
    c.country.toLowerCase().includes(search.toLowerCase())
  );

  const visitedCount = cafes.filter((c) => c.visited).length;

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>
        Hard Rock Cafe Tracker ({visitedCount}/{cafes.length})
      </h1>
      <div style={{ textAlign: 'center', marginBottom: '16px' }}>
        <input
          type="text"
          placeholder="Search city or country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '6px', width: '250px' }}
        />
      </div>
      <div style={{ display: 'flex', gap: '20px' }}>
        <div style={{ flex: 1, maxHeight: '700px', overflowY: 'auto' }}>
          <CafeList
            cafes={filtered}
            onToggle={toggleVisited}
            onPhotoUploaded={handlePhotoUploaded}
            onAddCafe={addManualCafe}
          />
        </div>
        <div style={{ flex: 2 }}>
          <MapView cafes={cafes} onToggle={toggleVisited} />
        </div>
      </div>
    </div>
  );
}

export default App;