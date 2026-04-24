import { Link } from 'react-router-dom';
import clsx from 'clsx';

export default function JobCard({ job }) {
  return (
    <Link 
      to={`/jobs/${job.id}`}
      className="block bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:border-gray-300 hover:shadow-md group"
    >
      <div className="flex flex-col sm:flex-row gap-5 items-start">
        
        <div className="flex-shrink-0 w-12 h-12 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-center">
          <iconify-icon 
            icon={job.companyIcon} 
            width="24" 
            class={clsx(job.iconColor, "transition-transform group-hover:scale-110 duration-300")}
          ></iconify-icon>
        </div>

        <div className="flex-1 min-w-0 w-full">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-1">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-gray-900 group-hover:text-black line-clamp-1">
                {job.title}
              </h3>
              <p className="text-sm font-medium text-gray-500 flex items-center gap-2 mt-1">
                <span className="text-gray-900">{job.company}</span>
                <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                <span className="flex items-center gap-1">
                  <iconify-icon icon="solar:map-point-linear"></iconify-icon>
                  {job.location}
                </span>
              </p>
            </div>
            
            <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start w-full sm:w-auto mt-2 sm:mt-0">
              <span className="text-sm font-medium text-gray-900">{job.salary}</span>
              <span className="text-xs text-gray-500 sm:mt-1">{job.postedAt}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
              {job.type}
            </span>
            {job.skills.slice(0, 3).map(skill => (
              <span key={skill} className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-50 text-gray-600 border border-gray-200">
                {skill}
              </span>
            ))}
            {job.skills.length > 3 && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-50 text-gray-500 border border-gray-200">
                +{job.skills.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}