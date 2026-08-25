import React, { useState } from 'react';
import { Camera, MapPin, Clock, Check, X, ArrowUpRight, ZoomIn } from 'lucide-react';
import { GALLERY_PROJECTS } from '../data/plumbingData';
import { GalleryProject } from '../types';

export const WorkGallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [activeModalProject, setActiveModalProject] = useState<GalleryProject | null>(null);

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'heaters', label: 'Water Heaters' },
    { id: 'bathroom', label: 'Bathroom Fitouts' },
    { id: 'drains-pipes', label: 'Pipes & Repiping' },
    { id: 'fixtures', label: 'Fixtures & Disposals' },
  ];

  const filteredProjects = activeFilter === 'all'
    ? GALLERY_PROJECTS
    : GALLERY_PROJECTS.filter(p => p.category === activeFilter);

  return (
    <section id="gallery" className="py-16 md:py-24 bg-white relative">
      
      {/* Lightbox Modal */}
      {activeModalProject && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveModalProject(null)}
        >
          <div 
            className="relative bg-white w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl border border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 border border-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 sm:h-96 w-full bg-slate-900">
              <img
                src={activeModalProject.image}
                alt={activeModalProject.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{activeModalProject.title}</h3>
                <div className="flex items-center gap-3 text-xs text-slate-500 font-semibold">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-blue-600" />
                    {activeModalProject.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                    {activeModalProject.timeframe}
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {activeModalProject.description}
              </p>

              <div className="p-3.5 bg-blue-50/80 rounded-xl border border-blue-100 text-xs sm:text-sm text-blue-900 font-medium">
                <strong>Project Result:</strong> {activeModalProject.details}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-800 text-xs font-bold uppercase tracking-wider border border-blue-200">
            <Camera className="w-3.5 h-3.5 text-blue-600" />
            <span>Our Real Craftsmanship</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Recent Plumbing Work & <br className="hidden sm:inline" />
            <span className="text-blue-600">Finished Installations</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            Browse genuine examples of residential repiping, tankless conversions, luxury bathroom rough-ins, and emergency line unclogs.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeFilter === f.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveModalProject(project)}
              className="group relative bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-64 w-full overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Top Location & Zoom icon */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-900/80 text-white backdrop-blur-md flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-cyan-400" />
                    {project.location}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                {/* Bottom Overlaid Project Info */}
                <div className="absolute bottom-3 left-4 right-4 text-white space-y-1">
                  <span className="text-[11px] uppercase tracking-wider font-extrabold text-cyan-300">
                    {project.timeframe}
                  </span>
                  <h3 className="text-lg font-bold leading-tight group-hover:text-cyan-200 transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Text Snippet under */}
              <div className="p-4 bg-white space-y-2">
                <p className="text-xs sm:text-sm text-slate-600 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex items-center justify-between text-xs font-bold text-blue-600 pt-1">
                  <span>View Project Specs</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
