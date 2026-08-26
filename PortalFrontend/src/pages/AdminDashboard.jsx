import { useEffect, useState } from 'react';
import api from '../services/api';

const emptyForm = {
  title: '',
  description: '',
  price: '',
  propertyType: 'Residential',
  areaSqft: '',
  bedrooms: '',
  bathrooms: '',
  street: '',
  city: '',
  state: '',
  zipCode: '',
  lat: '',
  lng: '',
};

export default function AdminDashboard() {
  const [properties, setProperties] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [platFile, setPlatFile] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [editingId, setEditingId] = useState(null);

  const loadProperties = async () => {
    const { data } = await api.get('/properties');
    setProperties(data);
  };

  useEffect(() => {
    loadProperties();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setPlatFile(null);
    setPhotoFile(null);
    setEditingId(null);
    setMessage('');
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleEdit = (property) => {
    setForm({
      title: property.title || '',
      description: property.description || '',
      price: property.price || '',
      propertyType: property.propertyType || 'Residential',
      areaSqft: property.areaSqft || '',
      bedrooms: property.bedrooms || '',
      bathrooms: property.bathrooms || '',
      street: property.address?.street || '',
      city: property.address?.city || '',
      state: property.address?.state || '',
      zipCode: property.address?.zipCode || '',
      lat: property.location?.lat ?? '',
      lng: property.location?.lng ?? '',
    });
    setEditingId(property._id);
    setPlatFile(null);
    setPhotoFile(null);
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');

    try {
      // multer expects "multipart/form-data", not JSON, whenever a file is
      // involved — FormData is the browser API that builds that request body.
      const fd = new FormData();
      const appendIfPresent = (key, value) => {
        if (value !== '' && value !== null && value !== undefined) {
          fd.append(key, value);
        }
      };

      appendIfPresent('title', form.title);
      appendIfPresent('description', form.description);
      appendIfPresent('price', form.price);
      appendIfPresent('propertyType', form.propertyType);
      appendIfPresent('areaSqft', form.areaSqft);
      appendIfPresent('bedrooms', form.bedrooms);
      appendIfPresent('bathrooms', form.bathrooms);
      appendIfPresent(
        'address',
        JSON.stringify({ street: form.street, city: form.city, state: form.state, zipCode: form.zipCode })
      );
      appendIfPresent('location', JSON.stringify({ lat: Number(form.lat), lng: Number(form.lng) }));
      if (platFile) fd.append('platDocument', platFile);
      if (photoFile) fd.append('propertyPhoto', photoFile);

      if (editingId) {
        await api.put(`/properties/${editingId}`, fd, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          transformRequest: [(data) => data],
        });
        setMessage('Property updated successfully!');
      } else {
        await api.post('/properties', fd, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          transformRequest: [(data) => data],
        });
        setMessage('Property added successfully!');
      }

      resetForm();
      loadProperties();
    } catch (err) {
      console.error(err);
      setMessage(
        err.response?.data?.message ||
        err.message ||
        (editingId ? 'Failed to update property' : 'Failed to add property')
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this property?')) return;
    await api.delete(`/properties/${id}`);
    if (editingId === id) {
      resetForm();
    }
    loadProperties();
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="font-display font-900 text-3xl text-indigo mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Add property form */}
        <div className="bg-white rounded-xl border border-black/5 p-6 h-fit">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-700 text-xl text-indigo">{editingId ? 'Edit Property' : 'Add New Property'}</h2>
            {editingId && (
              <button type="button" onClick={resetForm} className="text-sm font-600 text-coral hover:underline">
                Cancel edit
              </button>
            )}
          </div>

          {message && (
            <div className="bg-teal/10 text-teal text-sm px-4 py-2 rounded-lg mb-4">{message}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <input name="title" placeholder="Title" required value={form.title} onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal" />
            <textarea name="description" placeholder="Description" required value={form.description} onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal" rows={3} />

            <div className="grid grid-cols-2 gap-3">
              <input name="price" type="number" placeholder="Price ($)" required value={form.price} onChange={handleChange}
                className="px-3 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal" />
              <select name="propertyType" value={form.propertyType} onChange={handleChange}
                className="px-3 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal">
                <option>Residential</option>
                <option>Commercial</option>
                <option>Land</option>
                <option>Industrial</option>
              </select>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <input name="areaSqft" type="number" placeholder="Sqft" value={form.areaSqft} onChange={handleChange}
                className="px-3 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal" />
              <input name="bedrooms" type="number" placeholder="Beds" value={form.bedrooms} onChange={handleChange}
                className="px-3 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal" />
              <input name="bathrooms" type="number" placeholder="Baths" value={form.bathrooms} onChange={handleChange}
                className="px-3 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal" />
            </div>

            <input name="street" placeholder="Street" value={form.street} onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal" />
            <div className="grid grid-cols-3 gap-3">
              <input name="city" placeholder="City" required value={form.city} onChange={handleChange}
                className="px-3 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal" />
              <input name="state" placeholder="State" required value={form.state} onChange={handleChange}
                className="px-3 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal" />
              <input name="zipCode" placeholder="Zip" value={form.zipCode} onChange={handleChange}
                className="px-3 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input name="lat" type="number" step="any" placeholder="Latitude" required value={form.lat} onChange={handleChange}
                className="px-3 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal" />
              <input name="lng" type="number" step="any" placeholder="Longitude" required value={form.lng} onChange={handleChange}
                className="px-3 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal" />
            </div>
            <p className="text-xs text-charcoal/40 -mt-1">
              Tip: right-click a location on Google Maps to copy its lat/lng.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-sm font-500 text-charcoal/70">Plat Document (PDF or image)</label>
                <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setPlatFile(e.target.files[0])}
                  className="w-full mt-1 text-sm" />
              </div>
              <div>
                <label className="text-sm font-500 text-charcoal/70">Property Photo (image)</label>
                <input type="file" accept=".jpg,.jpeg,.png" onChange={(e) => setPhotoFile(e.target.files[0])}
                  className="w-full mt-1 text-sm" />
              </div>
              {editingId && (
                <p className="text-xs text-charcoal/50">Choose a new file to replace the current document/photo, or leave it empty to keep the existing one.</p>
              )}
            </div>

            <button type="submit" disabled={submitting}
              className="w-full bg-indigo text-cream font-600 py-2.5 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50">
              {submitting ? 'Saving...' : editingId ? 'Update Property' : 'Add Property'}
            </button>
          </form>
        </div>

        {/* Existing properties list */}
        <div>
          <h2 className="font-display font-700 text-xl text-indigo mb-4">
            Listed Properties ({properties.length})
          </h2>
          <div className="space-y-3">
            {properties.map((p) => (
              <div key={p._id} className="bg-white rounded-lg border border-black/5 p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-16 h-16 rounded-lg bg-indigo-light/40 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {p.images?.[0] ? (
                      <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[10px] text-charcoal/50 text-center">No photo</span>
                    )}
                  </div>
                  <div>
                    <p className="font-600 text-indigo">{p.title}</p>
                    <p className="text-xs text-charcoal/50">
                      {p.address?.city}, {p.address?.state} · ${Number(p.price).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleEdit(p)}
                    className="text-indigo text-sm font-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="text-coral text-sm font-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
