import React, { useState } from 'react';
import { Star, CheckCircle2, MessageSquare, ThumbsUp, Quote, ShieldCheck } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/plumbingData';

export const ReviewsSection: React.FC = () => {
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');

  const filteredReviews = filterRating === 'all'
    ? CUSTOMER_REVIEWS
    : CUSTOMER_REVIEWS.filter(r => r.rating === filterRating);

  return (
    <section id="reviews" className="py-16 md:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>Verified Customer Testimonials</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Real Reviews from <br className="hidden sm:inline" />
            <span className="text-blue-600">Local Homeowners</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            See how our licensed plumbers resolved urgent crises, saved families from water damage, and delivered top-tier residential installations.
          </p>
        </div>

        {/* Overall Rating Proof Card */}
        <div className="max-w-4xl mx-auto mb-12 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="flex flex-col items-center sm:items-start">
              <div className="text-4xl sm:text-5xl font-extrabold text-slate-900 flex items-center gap-2">
                <span>4.9</span>
                <span className="text-lg sm:text-xl text-slate-400 font-medium">/ 5.0</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>

            <div className="h-10 w-px bg-slate-200 hidden sm:block" />

            <div className="space-y-1">
              <h4 className="text-base font-bold text-slate-900">Over 400+ 5-Star Reviews</h4>
              <p className="text-xs sm:text-sm text-slate-500">
                Verified on Google Business, Yelp, and Angi with a 99.4% customer satisfaction score.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Google Verified</span>
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span>Yelp Top Rated</span>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4 relative group"
            >
              <div className="space-y-3">
                {/* Header with stars & source */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400">
                    {rev.date}
                  </span>
                </div>

                {/* Service Tag */}
                <div className="inline-block px-2.5 py-1 rounded-md text-[11px] font-bold bg-blue-50 text-blue-700">
                  {rev.serviceUsed}
                </div>

                {/* Review Text */}
                <p className="text-sm text-slate-700 leading-relaxed italic">
                  "{rev.reviewText}"
                </p>
              </div>

              {/* Author footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-slate-900">{rev.author}</div>
                  <div className="text-[11px] text-slate-500">{rev.location}</div>
                </div>

                {rev.verified && (
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
