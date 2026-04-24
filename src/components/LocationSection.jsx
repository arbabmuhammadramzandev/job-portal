import { LOCATIONS } from '../data/jobs';

export default function LocationSection({ onSelectLocation }) {
  return (
    <section className="mb-20 fade-in" style={{ animationDelay: '0.4s' }}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold tracking-tight text-gray-900">Popular locations</h2>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {LOCATIONS.map((location) => (
          <button
            key={location.name}
            onClick={() => onSelectLocation(location.name)}
            className="group relative h-48 rounded-xl overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 slide-up"
          >
            <div className="absolute inset-0 bg-gray-900">
              <img 
                src={location.image} 
                alt={location.name}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105 transform"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.style.background = 'linear-gradient(135deg, #1f2937 0%, #374151 100%)';
                }}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 p-5">
              <div className="flex items-center gap-2 text-white/90 mb-1">
                <iconify-icon icon={location.icon} width="16"></iconify-icon>
              </div>
              <h3 className="text-lg font-semibold text-white tracking-tight">{location.name}</h3>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}