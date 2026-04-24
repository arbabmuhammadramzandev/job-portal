import { COMPANIES } from '../data/jobs';
import clsx from 'clsx';

export default function CompanyMarquee() {
  const marqueeItems = [...COMPANIES, ...COMPANIES, ...COMPANIES];

  return (
    <div className="w-full overflow-hidden whitespace-nowrap py-8 mb-16 fade-in" style={{ animationDelay: '0.2s' }}>
      <p className="text-center text-xs font-medium text-gray-400 uppercase tracking-widest mb-6">
        Trusted by leading teams worldwide
      </p>
      
      <div className="relative w-[200vw] sm:w-[150vw] md:w-[120vw] flex justify-center -ml-[50vw] sm:-ml-[25vw] md:-ml-[10vw]">
        <div className="inline-flex items-center animate-marquee group">
          {marqueeItems.map((company, i) => (
            <div 
              key={i} 
              className="inline-flex items-center justify-center min-w-[200px] gap-2.5 opacity-40 hover:opacity-100 transition-all duration-300 hover:scale-110 cursor-pointer grayscale hover:grayscale-0"
            >
               <iconify-icon icon={company.icon} width="28" className={clsx(company.color)}></iconify-icon>
               <span className="font-semibold text-lg text-gray-900 tracking-tight">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}