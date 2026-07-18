import React, { useState } from 'react';
import { BLOGS_DATA } from '../../data';
import { Search, Calendar, Clock, BookOpen, ArrowRight, BookMarked } from 'lucide-react';

export default function BlogIndexPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | string>('all');

  const categories = ['all', ...Array.from(new Set(BLOGS_DATA.map(b => b.category)))];

  const filteredBlogs = BLOGS_DATA.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || blog.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handlePostClick = (postId: string) => {
    window.location.hash = `#/updates/${postId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="py-24 sm:py-28 bg-[#FCFAF6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
            Lex Claws Intelligence
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-slate-900 font-bold tracking-tight">
            Legal Updates & Articles
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-lg mx-auto font-light leading-relaxed">
            Plain translations of statutory laws, Supreme Court verdicts, and public advisory guidelines written by our senior advocates.
          </p>
          <div className="w-16 h-1 bg-[#b5945b] mx-auto rounded-full" />
        </div>

        {/* Search and Filters row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white border border-slate-150 p-4.5 rounded-3xl shadow-sm">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search legal articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs sm:text-sm pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-[#826639] hover:border-[#b5945b] rounded-xl outline-none transition-colors"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`cursor-pointer px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-all border ${
                  activeCategory === cat
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : 'bg-slate-50 border-slate-150 text-slate-600 hover:border-[#b5945b] hover:text-slate-900'
                }`}
              >
                {cat === 'all' ? 'All Posts' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles list grid */}
        {filteredBlogs.length === 0 ? (
          <div className="text-center py-20 bg-white border border-slate-150 rounded-3xl shadow-sm">
            <BookMarked className="w-12 h-12 text-[#826639] mx-auto opacity-30 mb-3 animate-bounce" />
            <p className="text-sm text-slate-500 font-sans font-light">No legal articles matched your current query criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlogs.map((blog) => (
              <div
                key={blog.id}
                onClick={() => handlePostClick(blog.id)}
                className="cursor-pointer bg-white border border-slate-150 hover:border-[#b5945b] rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group h-[380px]"
              >
                {/* Header Image placeholder / Category Tag */}
                <div className="p-6 pb-0 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-[#826639] bg-[#FAF8F5] border border-[#b5945b]/20 px-3 py-1 rounded-full uppercase">
                      {blog.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 font-semibold uppercase">
                      {blog.readTime}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-lg text-slate-900 group-hover:text-[#826639] transition-colors line-clamp-2 leading-snug">
                      {blog.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-505 font-light leading-relaxed font-sans line-clamp-3">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                {/* Footer details */}
                <div className="p-6 bg-[#FAF8F5] border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span className="font-mono text-[10px] uppercase font-bold">{blog.date}</span>
                  </div>

                  <div className="flex items-center gap-1 text-[#826639]">
                    <span className="uppercase tracking-wider group-hover:underline">Read Article</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
