import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

export default function PropertyDetail() {
  const { id } = useParams(); // reads the :id from the URL, e.g. /property/abc123
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const { data } = await api.get(`/properties/${id}`);
        setProperty(data);
      } catch (err) {
        console.error('Failed to load property', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  if (loading) return <p className="text-center py-16 text-charcoal/50">Loading...</p>;
  if (!property) return <p className="text-center py-16 text-charcoal/50">Property not found.</p>;

  const isPdf = property.platDocument?.filePath?.toLowerCase().endsWith('.pdf');

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <h1 className="font-display font-900 text-3xl text-indigo">{property.title}</h1>
        <p className="text-charcoal/60 mt-1">
          {property.address?.street && `${property.address.street}, `}
          {property.address?.city}, {property.address?.state} {property.address?.zipCode}
        </p>

        <p className="mt-6 text-charcoal/80 leading-relaxed">{property.description}</p>

        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="bg-white rounded-lg p-4 text-center border border-black/5">
            <div className="font-mono text-lg font-500 text-indigo">{property.bedrooms ?? '-'}</div>
            <div className="text-xs text-charcoal/50 mt-1">Bedrooms</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center border border-black/5">
            <div className="font-mono text-lg font-500 text-indigo">{property.bathrooms ?? '-'}</div>
            <div className="text-xs text-charcoal/50 mt-1">Bathrooms</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center border border-black/5">
            <div className="font-mono text-lg font-500 text-indigo">{property.areaSqft ?? '-'}</div>
            <div className="text-xs text-charcoal/50 mt-1">Sqft</div>
          </div>
        </div>

        {/* THE PLAT VIEWER — the core feature of this project */}
        <div className="mt-10 space-y-8">
          {property.images?.[0] ? (
            <div>
              <h2 className="font-display font-700 text-xl text-indigo mb-3">Property Photo</h2>
              <div className="bg-white rounded-xl border border-black/5 overflow-hidden">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full max-h-[500px] object-contain"
                />
              </div>
            </div>
          ) : null}

          <div>
            <h2 className="font-display font-700 text-xl text-indigo mb-3">Plat Document</h2>
            {property.platDocument?.filePath ? (
              <div className="bg-white rounded-xl border border-black/5 overflow-hidden">
                {isPdf ? (
                  <iframe
                    src={property.platDocument.filePath}
                    title="Plat document"
                    className="w-full h-[600px]"
                  />
                ) : (
                  <img
                    src={property.platDocument.filePath}
                    alt="Property plat"
                    className="w-full object-contain"
                  />
                )}
                <a
                  href={property.platDocument.filePath}
                  download
                  className="block text-center bg-indigo text-cream py-2.5 font-600 hover:opacity-90 transition-opacity"
                >
                  Download Plat Document
                </a>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-black/5 p-8 text-center text-charcoal/50">
                No plat document has been uploaded for this property yet.
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-black/5 p-6 h-fit sticky top-24">
        <span className="font-mono text-2xl font-500 text-indigo">
          ${Number(property.price).toLocaleString()}
        </span>
        <span className={`stamp block w-fit mt-3 text-teal`}>{property.propertyType}</span>
        <p className="text-xs text-charcoal/50 mt-4">
          Listed by {property.listedBy?.name || 'Relastic Admin'}
        </p>
      </div>
    </div>
  );
}
