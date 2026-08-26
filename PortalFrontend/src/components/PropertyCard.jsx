import { Link } from 'react-router-dom';

// Each property type maps to one of our theme colors — this is the
// "color = information" idea from our design plan, not decoration.
const TYPE_COLORS = {
  Residential: 'text-teal',
  Commercial: 'text-coral',
  Land: 'text-amber',
  Industrial: 'text-indigo-light',
};

export default function PropertyCard({ property }) {
  const stampColor = TYPE_COLORS[property.propertyType] || 'text-charcoal';

  return (
    <Link
      to={`/property/${property._id}`}
      className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-black/5"
    >
      <div className="h-44 bg-indigo-light overflow-hidden relative">
        {property.images?.[0] ? (
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-cream/50 font-display text-sm">
            No photo yet
          </div>
        )}
        <span className={`stamp absolute top-3 right-3 bg-white/90 ${stampColor}`}>
          {property.propertyType}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-display font-700 text-lg text-indigo leading-snug">
          {property.title}
        </h3>
        <p className="text-sm text-charcoal/60 mt-0.5">
          {property.address?.city}, {property.address?.state}
        </p>
        <div className="flex items-center justify-between mt-3">
          <span className="font-mono font-500 text-indigo">
            ${Number(property.price).toLocaleString()}
          </span>
          <span className="text-xs text-charcoal/50">
            {property.areaSqft ? `${property.areaSqft} sqft` : ''}
          </span>
        </div>
      </div>
    </Link>
  );
}
