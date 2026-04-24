import { useState } from 'react';
import clsx from 'clsx';

const JOB_TYPES = ['All', 'Full-time', 'Part-time', 'Contract', 'Freelance'];
const EXPERIENCE_LEVELS = ['All', 'Entry', 'Mid', 'Senior', 'Lead'];
const CATEGORIES = ['All', 'Engineering', 'Design', 'Product', 'Marketing', 'Data'];

export default function SearchFilters({ filters, onFilterChange }) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleChange = (field, value) => {
    onFilterChange({ ...filters, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleReset = () => {
    onFilterChange({ 
      keyword: '', 
      location: '', 
      type: 'All', 
      category: 'All', 
      experienceLevel: 'All' 
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2 mb-8 fade-in transition-all duration-300">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col md:flex-row gap-2">
          <div className="flex-1 relative flex items-center">
            <div className="absolute left-3 text-gray-400 flex items-center pointer-events-none">
              <iconify-icon icon="solar:magnifer-linear" width="20"></iconify-icon>
            </div>
            <input
              type="text"
              placeholder="Job title, company, or skills..."
              value={filters.keyword}
              onChange={(e) => handleChange('keyword', e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-transparent text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-0 rounded-lg"
            />
          </div>

          <div className="hidden md:block w-px bg-gray-200 my-2"></div>

          <div className="flex-1 relative flex items-center">
            <div className="absolute left-3 text-gray-400 flex items-center pointer-events-none">
              <iconify-icon icon="solar:map-point-linear" width="20"></iconify-icon>
            </div>
            <input
              type="text"
              placeholder="City, state, or 'Remote'"
              value={filters.location}
              onChange={(e) => handleChange('location', e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-transparent text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-0 rounded-lg"
            />
          </div>

          <div className="hidden md:block w-px bg-gray-200 my-2"></div>

          <button 
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={clsx(
              "md:w-32 flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium rounded-lg transition-colors",
              showAdvanced ? "bg-gray-100 text-black" : "text-gray-600 hover:bg-gray-50"
            )}
          >
            <iconify-icon icon="solar:filters-outline" width="18"></iconify-icon>
            Filters
          </button>

          <button 
            type="button"
            onClick={handleReset}
            className="hidden md:flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <iconify-icon icon="solar:refresh-circle-linear" width="18"></iconify-icon>
            Reset
          </button>

          <button 
            type="submit" 
            className="md:hidden w-full mt-2 bg-black text-white rounded-lg py-3 text-sm font-medium"
          >
            Search Jobs
          </button>

          <button 
            type="button"
            onClick={handleReset}
            className="md:hidden w-full mt-2 bg-gray-100 text-black rounded-lg py-3 text-sm font-medium"
          >
            Reset Filters
          </button>
        </div>

        {/* Advanced Filters */}
        <div className={clsx(
          "overflow-hidden transition-all duration-300 ease-in-out",
          showAdvanced ? "max-h-48 opacity-100 mt-2 pt-2 border-t border-gray-100" : "max-h-0 opacity-0"
        )}>
          <div className="flex flex-col md:flex-row gap-4 p-2">
            
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">Category</label>
              <div className="relative flex items-center">
                <select
                  value={filters.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                  className="w-full pl-3 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-gray-300 appearance-none cursor-pointer transition-colors hover:bg-gray-100"
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
                </select>
                <div className="absolute right-3 text-gray-400 flex items-center pointer-events-none">
                  <iconify-icon icon="solar:alt-arrow-down-linear" width="16"></iconify-icon>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">Experience</label>
              <div className="relative flex items-center">
                <select
                  value={filters.experienceLevel}
                  onChange={(e) => handleChange('experienceLevel', e.target.value)}
                  className="w-full pl-3 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-gray-300 appearance-none cursor-pointer transition-colors hover:bg-gray-100"
                >
                  {EXPERIENCE_LEVELS.map(l => <option key={l} value={l}>{l === 'All' ? 'Any Experience' : l}</option>)}
                </select>
                <div className="absolute right-3 text-gray-400 flex items-center pointer-events-none">
                  <iconify-icon icon="solar:alt-arrow-down-linear" width="16"></iconify-icon>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">Job Type</label>
              <div className="relative flex items-center">
                <select
                  value={filters.type}
                  onChange={(e) => handleChange('type', e.target.value)}
                  className="w-full pl-3 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-gray-300 appearance-none cursor-pointer transition-colors hover:bg-gray-100"
                >
                  {JOB_TYPES.map(t => <option key={t} value={t}>{t === 'All' ? 'Any Type' : t}</option>)}
                </select>
                <div className="absolute right-3 text-gray-400 flex items-center pointer-events-none">
                  <iconify-icon icon="solar:alt-arrow-down-linear" width="16"></iconify-icon>
                </div>
              </div>
            </div>

          </div>
        </div>
      </form>
    </div>
  );
}