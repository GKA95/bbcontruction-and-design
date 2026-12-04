import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { FAQ_ITEMS, FaqItem } from '../data/content';
import { useSeo } from '../hooks/useSeo';

const FAQ_CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'Company & Enquiries',
  'Design & Drawings',
  'Costs & Quotations',
  'Diaspora Projects',
];

export const FaqPage: React.FC = () => {
  const { navigate } = useRouter();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | FaqItem['category']>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  useSeo({
    title: 'Frequently Asked Questions | Brain-bird Construction & Design Ltd.',
    description:
      'Answers to common questions about Brain-bird Construction & Design Ltd., architectural drawings, quotations, and diaspora building enquiries in Ghana.',
  });

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <section className="bg-[#12372A] text-[#F8F6F0] bg-blueprint-grid-dark border-b border-[#C6A76C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
            Common Questions
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-[#F8F6F0]/80 mt-5 max-w-2xl leading-relaxed">
            Clear answers regarding company contact details, enquiry workflows, illustrative
            gallery concepts, and project planning in Ghana.
          </p>
        </div>
      </section>

      <section className="bg-[#F8F6F0] py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Search & Category Filter */}
          <div className="bg-[#FFFFFF] border border-[#12372A]/12 p-5 space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-[#202826]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search questions..."
                aria-label="Search frequently asked questions"
                className="w-full pl-10 pr-4 py-2.5 border border-[#12372A]/20 text-sm focus:outline-none focus:border-[#12372A]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium border transition-colors ${
                    category === cat
                      ? 'bg-[#12372A] text-[#F8F6F0] border-[#12372A]'
                      : 'bg-[#F8F6F0] text-[#202826] border-[#12372A]/15 hover:border-[#12372A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Accordion */}
          <div className="space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="bg-[#FFFFFF] border border-[#12372A]/12 p-6 text-sm text-[#202826]/75">
                No questions matched your filter. Try clearing the search box.
              </div>
            ) : (
              filteredFaqs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className="bg-[#FFFFFF] border border-[#12372A]/12 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#F8F6F0]/60 transition-colors"
                    >
                      <div>
                        <p className="text-xs text-[#C6A76C] font-medium">{item.category}</p>
                        <h2 className="font-[family-name:var(--font-heading)] text-base sm:text-lg font-bold text-[#12372A] mt-0.5">
                          {item.question}
                        </h2>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#12372A] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#202826]/85 leading-relaxed border-t border-[#12372A]/8">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="bg-[#12372A] text-[#F8F6F0] p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold">
                Have a project-specific question?
              </h2>
              <p className="text-sm text-[#F8F6F0]/80 mt-1">
                Submit your project details via our quotation form or contact our Adenta office.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/request-quotation')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#C6A76C] text-[#12372A] text-sm font-semibold hover:bg-[#d6ba82] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request a Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
