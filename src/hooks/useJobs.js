import { useState, useMemo, useEffect } from 'react';
import { mockJobs } from '../data/jobs';

export function useJobs(filters) {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setJobs(mockJobs);
      setIsLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  const filteredAndRankedJobs = useMemo(() => {
    if (!jobs.length) return [];

    let result = [...jobs];
    const { keyword, location, type, category, experienceLevel } = filters;

    result = result.filter(job => {
      const kw = keyword?.toLowerCase() || '';
      const loc = location?.toLowerCase() || '';

      const matchKeyword = kw === '' || 
        job.title.toLowerCase().includes(kw) ||
        job.company.toLowerCase().includes(kw) ||
        job.skills.some(skill => skill.toLowerCase().includes(kw));

      const matchLocation = loc === '' || 
        job.location.toLowerCase().includes(loc);

      const matchType = !type || type === 'All' || job.type === type;
      const matchCategory = !category || category === 'All' || job.category === category;
      const matchExp = !experienceLevel || experienceLevel === 'All' || job.experienceLevel === experienceLevel;

      return matchKeyword && matchLocation && matchType && matchCategory && matchExp;
    });

    result = result.map(job => {
      let score = 0;
      const kw = keyword?.toLowerCase() || '';
      const loc = location?.toLowerCase() || '';

      if (kw) {
        if (job.title.toLowerCase() === kw) score += 20;
        else if (job.title.toLowerCase().includes(kw)) score += 10;
        if (job.company.toLowerCase().includes(kw)) score += 8;
        if (job.skills.some(s => s.toLowerCase().includes(kw))) score += 5;
      }

      if (loc && job.location.toLowerCase().includes(loc)) score += 10;
      if (category && category !== 'All' && job.category === category) score += 15;
      if (experienceLevel && experienceLevel !== 'All' && job.experienceLevel === experienceLevel) score += 15;

      if (job.postedAt.includes('hour')) score += 5;

      return { ...job, _relevanceScore: score };
    });

    if (keyword || location || (category && category !== 'All') || (experienceLevel && experienceLevel !== 'All')) {
      result.sort((a, b) => b._relevanceScore - a._relevanceScore);
    }

    return result;
  }, [jobs, filters]);

  return { jobs: filteredAndRankedJobs, isLoading };
}