import { CATEGORIES } from '../data/jobs';

export default function CategorySection({ onSelectCategory }) {
  return (
    <section className="mb-16 fade-in" style={{ animationDelay: '0.3s' }}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold tracking-tight text-gray-900">Browse by area</h2>
        <button 
          onClick={() => onSelectCategory('View All')}
          className="text-sm font-medium text-black underline underline-offset-4 hover:text-gray-600 transition-colors"
        >
          View all
        </button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {CATEGORIES.map((category) => (
          <button
            key={category.name}
            onClick={() => onSelectCategory(category.name)}
            className="group flex flex-col items-start p-5 bg-white rounded-xl border border-gray-200 hover:border-gray-900 hover:shadow-md transition-all duration-300 text-left slide-up"
          >
            <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center mb-4 text-gray-900 group-hover:bg-black group-hover:text-white transition-colors duration-300">
              <iconify-icon icon={category.icon} width="20"></iconify-icon>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
            <p className="text-sm text-gray-500">{category.count} open roles</p>
          </button>
        ))}
      </div>
    </section>
  );
}