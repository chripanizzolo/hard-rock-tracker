import { useState } from 'react';
import UploadShirt from './UploadShirt';
import AddCafeForm from './AddCafeForm';

export default function CafeList({ cafes, onToggle, onPhotoUploaded, onAddCafe }) {
  const [openRegions, setOpenRegions] = useState({});
  const [openCountries, setOpenCountries] = useState({});

  const grouped = {};
  cafes.forEach((cafe) => {
    if (!grouped[cafe.region]) grouped[cafe.region] = {};
    if (!grouped[cafe.region][cafe.country]) grouped[cafe.region][cafe.country] = [];
    grouped[cafe.region][cafe.country].push(cafe);
  });

  function toggleRegion(region) {
    setOpenRegions((prev) => ({ ...prev, [region]: !prev[region] }));
  }

  function toggleCountry(key) {
    setOpenCountries((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function countVisited(list) {
    return list.filter((c) => c.visited).length;
  }

  return (
    <div>
      {Object.keys(grouped).sort().map((region) => {
        const regionCafes = Object.values(grouped[region]).flat();
        const regionVisited = countVisited(regionCafes);
        const isRegionOpen = openRegions[region];

        return (
          <div key={region} style={{ marginBottom: '10px' }}>
            <h2
              onClick={() => toggleRegion(region)}
              style={{ cursor: 'pointer', userSelect: 'none' }}
            >
              {isRegionOpen ? '▼' : '▶'} {region} ({regionVisited}/{regionCafes.length})
            </h2>

            {isRegionOpen &&
              Object.keys(grouped[region]).sort().map((country) => {
                const key = `${region}-${country}`;
                const countryCafes = grouped[region][country];
                const countryVisited = countVisited(countryCafes);
                const isCountryOpen = openCountries[key];

                return (
                  <div key={key} style={{ marginLeft: '16px', marginBottom: '6px' }}>
                    <h3
                      onClick={() => toggleCountry(key)}
                      style={{ cursor: 'pointer', userSelect: 'none' }}
                    >
                      {isCountryOpen ? '▼' : '▶'} {country} ({countryVisited}/{countryCafes.length})
                    </h3>

                    {isCountryOpen && (
                      <ul style={{ listStyle: 'none', paddingLeft: '16px' }}>
                        {countryCafes.map((cafe) => (
                          <li key={cafe.id} style={{ marginBottom: '8px' }}>
                            <label style={{ opacity: cafe.status === 'closed' ? 0.6 : 1 }}>
                              <input
                                type="checkbox"
                                checked={cafe.visited}
                                onChange={() => onToggle(cafe.id)}
                              />
                              {' '}{cafe.city}
                              {cafe.status === 'closed' && ' (closed)'}
                              {cafe.manually_added && ' ✎'}
                            </label>
                            {cafe.visited && (
                              <UploadShirt
                                cafeId={cafe.id}
                                currentUrl={cafe.shirt_photo_url}
                                onUploaded={onPhotoUploaded}
                              />
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
          </div>
        );
      })}

      <AddCafeForm onAddCafe={onAddCafe} />
    </div>
  );
}