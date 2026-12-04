import { useEffect } from 'react';
import { COMPANY_CONFIG } from '../config/company';

interface SeoOptions {
  title: string;
  description: string;
}

export function useSeo({ title, description }: SeoOptions) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, content: string, attrName: 'name' | 'property', attrVal: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', description, 'name', 'description');
    setMeta('meta[property="og:title"]', title, 'property', 'og:title');
    setMeta('meta[property="og:description"]', description, 'property', 'og:description');
    setMeta('meta[name="twitter:title"]', title, 'name', 'twitter:title');
    setMeta('meta[name="twitter:description"]', description, 'name', 'twitter:description');
    setMeta(
      'meta[name="robots"]',
      COMPANY_CONFIG.allowSearchIndexing ? 'index, follow' : 'noindex, nofollow',
      'name',
      'robots'
    );
  }, [title, description]);
}
