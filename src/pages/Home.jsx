import { useState, useRef } from 'react';
import SearchFilters from '../components/SearchFilters';
import JobCard from '../components/JobCard';
import CompanyMarquee from '../components/CompanyMarquee';
import CategorySection from '../components/CategorySection';
import LocationSection from '../components/LocationSection';
import { useJobs } from '../hooks/useJobs';

export default function Home() {
  const [filters, setFilters] = useState({ 
    keyword: '', 
    location: '', 
    type: 'All', 
    category: 'All', 
    experienceLevel: 'All' 
  });
  
  const jobsRef = useRef(null);
  const { jobs, isLoading } = useJobs(filters);

  const handleFilterSelect = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    jobsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full max-w-5xl mx-auto pb-12">
      <div className="py-12 md:py-16 text-center fade-in">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-gray-900 mb-5">
          Find your next <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-500">perfect role.</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Discover opportunities at the world's most innovative companies. 
          Curated roles tailored to your professional skills and experience.
        </p>
      </div>

      <CompanyMarquee />

      <CategorySection 
        onSelectCategory={(category) => handleFilterSelect({ category: category === 'View All' ? 'All' : category })} 
      />

      <LocationSection 
        onSelectLocation={(location) => handleFilterSelect({ location: location === 'View All' ? '' : location === 'Remote' ? 'Remote' : location })} 
      />

      <div ref={jobsRef} className="pt-8 scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <SearchFilters filters={filters} onFilterChange={setFilters} />

          <div className="mt-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold tracking-tight text-gray-900">
                {isLoading ? 'Searching...' : `${jobs.length} roles found`}
              </h2>
              {jobs.length > 0 && !isLoading && (
                <span className="text-sm font-medium text-gray-500 flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-md border border-gray-200">
                  <iconify-icon icon="solar:sort-from-top-to-bottom-linear"></iconify-icon>
                  Ranked by relevance
                </span>
              )}
            </div>

            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-full h-36 bg-gray-100 animate-pulse rounded-xl border border-gray-200"></div>
                ))}
              </div>
            ) : jobs.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-xl border border-gray-200 border-dashed fade-in">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                  <iconify-icon icon="solar:ghost-smile-linear" width="24"></iconify-icon>
                </div>
                <h3 className="text-base font-medium text-gray-900 mb-1">No matches found</h3>
                <p className="text-sm text-gray-500">Try adjusting your advanced filters or keywords.</p>
                <button 
                  onClick={() => setFilters({ keyword: '', location: '', type: 'All', category: 'All', experienceLevel: 'All' })}
                  className="mt-4 text-sm font-medium text-black hover:text-gray-600 underline underline-offset-4 transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {jobs.map((job, index) => (
                  <div key={job.id} className="slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                    <JobCard job={job} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}