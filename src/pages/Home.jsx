import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../services/api';
import PropertyCard from '../components/PropertyCard';

// Leaflet's default marker icons reference image paths that don't resolve
// correctly once bundled by Vite. This re-points them at a CDN so pins
// actually render instead of showing broken image icons.
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ keyword: '', city: '', propertyType: '' });

  // Fetch whenever filters change. In a bigger app we'd debounce this;
  // for a learning project, fetching on every keystroke is fine and simple.
  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const params = {};
        if (filters.keyword) params.keyword = filters.keyword;
        if (filters.city) params.city = filters.city;
        if (filters.propertyType) params.propertyType = filters.propertyType;

        const { data } = await api.get('/properties', { params });
        setProperties(data);
      } catch (err) {
        console.error('Failed to load properties', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, [filters]);

  // Default map center — India, since that's roughly the user base here.
  // Once real properties load, we could recenter on their average location.
  const mapCenter = properties.length
    ? [properties[0].location.lat, properties[0].location.lng]
    : [22.7196, 75.8577]; // Indore, MP as a sensible default

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="font-display font-900 text-4xl text-indigo">
          Find your next plat
        </h1>
        <p className="text-charcoal/60 mt-1">
          Search verified properties and view their official plat documents.
        </p>
      </div>

      {/* Search filters */}
      <div className="flex flex-wrap gap-3 mb-8 bg-white p-4 rounded-xl shadow-sm border border-black/5">
        <input
          type="text"
          placeholder="Search by title or keyword..."
          className="flex-1 min-w-[200px] px-4 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal"
          value={filters.keyword}
          onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
        />
        <input
          type="text"
          placeholder="City"
          className="px-4 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal"
          value={filters.city}
          onChange={(e) => setFilters({ ...filters, city: e.target.value })}
        />
        <select
          className="px-4 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal"
          value={filters.propertyType}
          onChange={(e) => setFilters({ ...filters, propertyType: e.target.value })}
        >
          <option value="">All types</option>
          <option value="Residential">Residential</option>
          <option value="Commercial">Commercial</option>
          <option value="Land">Land</option>
          <option value="Industrial">Industrial</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Property grid */}
        <div className="lg:col-span-2">
          {loading ? (
            <p className="text-charcoal/50">Loading properties...</p>
          ) : properties.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center text-charcoal/50 border border-black/5">
              No properties match your search yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {properties.map((p) => (
                <PropertyCard key={p._id} property={p} />
              ))}
            </div>
          )}
        </div>

        {/* Map */}
        <div className="rounded-xl overflow-hidden shadow-sm border border-black/5 h-[500px] sticky top-24">
          <MapContainer center={mapCenter} zoom={11} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {properties.map((p) => (
              <Marker key={p._id} position={[p.location.lat, p.location.lng]}>
                <Popup>
                  <strong>{p.title}</strong>
                  <br />${Number(p.price).toLocaleString()}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}
