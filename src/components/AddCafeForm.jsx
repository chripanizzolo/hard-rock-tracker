import { useState } from 'react';

export default function AddCafeForm({ onAddCafe }) {
  const [region, setRegion] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [status, setStatus] = useState('closed');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!region || !country || !city || !lat || !lng) return;
    onAddCafe({
      region,
      country,
      city,
      status,
      lat: parseFloat(lat),
      lng: parseFloat(lng),
    });
    setRegion('');
    setCountry('');
    setCity('');
    setStatus('closed');
    setLat('');
    setLng('');
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '24px', borderTop: '1px solid #ccc', paddingTop: '12px' }}>
      <h3>Add a location manually</h3>
      <p style={{ fontSize: '0.85em', color: '#666' }}>
        For cafes that have closed or aren't on the current official list.
        Find coordinates by searching the city on{' '}
        <a href="https://www.latlong.net/" target="_blank" rel="noreferrer">latlong.net</a>.
      </p>
      <div style={{ marginBottom: '6px' }}>
        <input placeholder="Region (e.g. Europe)" value={region} onChange={(e) => setRegion(e.target.value)} style={{ width: '100%' }} />
      </div>
      <div style={{ marginBottom: '6px' }}>
        <input placeholder="Country" value={country} onChange={(e) => setCountry(e.target.value)} style={{ width: '100%' }} />
      </div>
      <div style={{ marginBottom: '6px' }}>
        <input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} style={{ width: '100%' }} />
      </div>
      <div style={{ marginBottom: '6px', display: 'flex', gap: '6px' }}>
        <input placeholder="Latitude" value={lat} onChange={(e) => setLat(e.target.value)} style={{ width: '50%' }} />
        <input placeholder="Longitude" value={lng} onChange={(e) => setLng(e.target.value)} style={{ width: '50%' }} />
      </div>
      <div style={{ marginBottom: '6px' }}>
        <label>
          Status:{' '}
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="closed">Closed</option>
            <option value="open">Open</option>
          </select>
        </label>
      </div>
      <button type="submit">Add</button>
    </form>
  );
}