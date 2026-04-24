import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { mockJobs } from '../data/jobs';
import clsx from 'clsx';

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      const foundJob = mockJobs.find(j => j.id === id);
      setJob(foundJob || null);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [id]);

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-4 animate-pulse fade-in">
        <div className="h-4 w-24 bg-gray-200 rounded mb-8"></div>
        <div className="h-12 w-3/4 bg-gray-200 rounded mb-4"></div>
        <div className="h-6 w-1/2 bg-gray-200 rounded mb-8"></div>
        <div className="space-y-4 mt-8">
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="max-w-3xl mx-auto py-20 text-center fade-in">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900 mb-2">Job not found</h2>
        <p className="text-gray-500 mb-6">The position you're looking for doesn't exist or has been removed.</p>
        <button 
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          <iconify-icon icon="solar:arrow-left-linear"></iconify-icon>
          Back to Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto pb-20 fade-in">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors mb-8 group">
        <iconify-icon icon="solar:arrow-left-linear" class="transition-transform group-hover:-translate-x-1"></iconify-icon>
        All Jobs
      </Link>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="p-8 md:p-10 border-b border-gray-100">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex gap-5">
              <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                 <iconify-icon icon={job.companyIcon} width="32" class={clsx(job.iconColor)}></iconify-icon>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-gray-900 mb-2">
                  {job.title}
                </h1>
                <div className="text-base font-medium text-gray-900 flex items-center gap-2 mb-4">
                  <span>{job.company}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                  <span className="text-gray-500">{job.location}</span>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-gray-100 text-gray-800">
                    <iconify-icon icon="solar:briefcase-linear" class="mr-1.5 opacity-70"></iconify-icon>
                    {job.type}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-green-50 text-green-700 border border-green-100">
                    <iconify-icon icon="solar:wad-of-money-linear" class="mr-1.5 opacity-70"></iconify-icon>
                    {job.salary}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex-shrink-0 flex flex-col items-stretch md:items-end gap-3 mt-4 md:mt-0">
              <button className="bg-black hover:bg-gray-800 text-white font-medium py-3 px-8 rounded-lg shadow-sm transition-all active:scale-95 text-sm w-full md:w-auto text-center">
                Apply Now
              </button>
              <span className="text-xs text-gray-500 text-center md:text-right flex items-center justify-center md:justify-end gap-1">
                <iconify-icon icon="solar:clock-circle-linear"></iconify-icon>
                Posted {job.postedAt}
              </span>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-10 bg-white">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-8">
              <section>
                <h2 className="text-lg font-semibold tracking-tight text-gray-900 mb-4">About the Role</h2>
                <div className="prose prose-sm prose-gray max-w-none text-gray-600 leading-relaxed">
                  <p>{job.description}</p>
                  <p className="mt-4">
                    As a key member of our team, you will be expected to take ownership of complex technical challenges, mentor junior developers, and contribute to our architectural roadmap. We value clear communication, a bias for action, and a deep sense of empathy for our users.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-lg font-semibold tracking-tight text-gray-900 mb-4">Required Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map(skill => (
                    <span key={skill} className="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-50 text-gray-700 border border-gray-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            <div className="md:col-span-1 border-t md:border-t-0 md:border-l border-gray-100 pt-8 md:pt-0 md:pl-8">
              <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">About {job.company}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                {job.aboutCompany}
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                    <iconify-icon icon="solar:users-group-rounded-linear"></iconify-icon>
                  </div>
                  <span>100-500 Employees</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                    <iconify-icon icon="solar:global-linear"></iconify-icon>
                  </div>
                  <a href="#" className="hover:text-black underline underline-offset-2 transition-colors">Visit Website</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}