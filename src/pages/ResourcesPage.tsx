import React, { useState } from 'react';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { CONSTRUCTION_RESOURCES, ResourceArticle } from '../data/content';
import { useSeo } from '../hooks/useSeo';

const RESOURCE_CATEGORIES = [
  'All',
  'Project Planning',
  'Architectural Design',
  'Cost & Budgeting',
  'Diaspora Guide',
  'Construction Stages',
];

export const ResourcesPage: React.FC = () => {
  const { navigate } = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState<ResourceArticle>(CONSTRUCTION_RESOURCES[0]);

  useSeo({
    title: 'Construction Resources | Brain-bird Construction & Design Ltd.',
    description:
      'Educational guides on planning a building project in Ghana, architectural drawings, construction cost factors, quantity surveying, and diaspora building.',
  });

  const filteredArticles = CONSTRUCTION_RESOURCES.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All' || article.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.summary.toLowerCase().includes(q) ||
      article.sections.some(
        (s) => s.heading.toLowerCase().includes(q) || s.body.toLowerCase().includes(q)
      );
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-[#12372A] text-[#F8F6F0] bg-blueprint-grid-dark border-b border-[#C6A76C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
            Knowledge &amp; Planning Centre
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
            Construction &amp; Architectural Planning Resources
          </h1>
          <p className="text-base sm:text-lg text-[#F8F6F0]/80 mt-5 max-w-2xl leading-relaxed">
            General educational articles to help landowners, families, and diaspora investors
            prepare thoughtful questions before starting a build in Ghana.
          </p>
        </div>
      </section>

      {/* Search & Filter Toolbar */}
      <section className="bg-[#FFFFFF] border-b border-[#12372A]/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 text-[#202826]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles (e.g. drawings, BoQ, abroad)..."
              aria-label="Search construction resource articles"
              className="w-full pl-10 pr-4 py-2.5 border border-[#12372A]/20 text-sm focus:outline-none focus:border-[#12372A]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {RESOURCE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#12372A] text-[#F8F6F0] border-[#12372A]'
                    : 'bg-[#F8F6F0] text-[#202826] border-[#12372A]/15 hover:border-[#12372A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Master-Detail Reader Layout */}
      <section className="bg-[#F8F6F0] py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Article List */}
          <div className="lg:col-span-5 space-y-3">
            {filteredArticles.length === 0 ? (
              <div className="bg-[#FFFFFF] border border-[#12372A]/12 p-6 text-sm text-[#202826]/75">
                No articles match your search. Clear filters to view all seven planning guides.
              </div>
            ) : (
              filteredArticles.map((article) => {
                const isSelected = activeArticle.id === article.id;
                return (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className={`w-full text-left p-5 border transition-colors ${
                      isSelected
                        ? 'bg-[#12372A] text-[#F8F6F0] border-[#12372A]'
                        : 'bg-[#FFFFFF] text-[#202826] border-[#12372A]/12 hover:border-[#C6A76C]'
                    }`}
                  >
                    <p
                      className={`text-xs ${
                        isSelected ? 'text-[#C6A76C]' : 'text-[#202826]/65'
                      }`}
                    >
                      {article.category} · {article.readTime}
                    </p>
                    <h2
                      className={`font-[family-name:var(--font-heading)] text-lg font-bold mt-1 ${
                        isSelected ? 'text-[#F8F6F0]' : 'text-[#12372A]'
                      }`}
                    >
                      {article.title}
                    </h2>
                    <p
                      className={`text-xs sm:text-sm mt-1.5 leading-relaxed ${
                        isSelected ? 'text-[#F8F6F0]/80' : 'text-[#202826]/75'
                      }`}
                    >
                      {article.summary}
                    </p>
                  </button>
                );
              })
            )}
          </div>

          {/* Active Article Body */}
          <article className="lg:col-span-7 bg-[#FFFFFF] border border-[#12372A]/15 p-6 sm:p-10 space-y-6">
            <div className="border-b border-[#12372A]/12 pb-5 space-y-2">
              <p className="text-xs font-medium text-[#C6A76C] uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span>
                  {activeArticle.category} · {activeArticle.readTime}
                </span>
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#12372A]">
                {activeArticle.title}
              </h2>
              <p className="text-sm sm:text-base text-[#202826]/80 leading-relaxed">
                {activeArticle.summary}
              </p>
            </div>

            <div className="space-y-6">
              {activeArticle.sections.map((sec) => (
                <div key={sec.heading} className="space-y-2">
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#12372A]">
                    {sec.heading}
                  </h3>
                  <p className="text-sm sm:text-base text-[#202826]/85 leading-relaxed">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-[#F8F6F0] border border-[#12372A]/12 p-5 space-y-2.5">
              <h3 className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-wider text-[#12372A]">
                Key Planning Takeaways
              </h3>
              <ul className="space-y-1.5 text-sm text-[#202826]/85">
                {activeArticle.keyTakeaways.map((tip) => (
                  <li key={tip} className="flex items-start gap-2">
                    <span className="text-[#C6A76C] font-bold" aria-hidden="true">
                      —
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#12372A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#202826]/65">
                General guidance only — confirm specific engineering, legal, and statutory
                requirements for your plot with qualified professionals.
              </p>
              <button
                type="button"
                onClick={() => navigate('/request-quotation')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#12372A] text-[#F8F6F0] text-sm font-medium hover:bg-[#0B241B] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};
