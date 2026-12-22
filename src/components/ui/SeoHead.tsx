import { useEffect } from 'react';
import type { JsonLdObject } from '../../lib/seo/jsonLd';

export interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  ogType?: 'website' | 'article';
  jsonLd?: JsonLdObject | JsonLdObject[];
}

function upsertMeta(
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  content: string,
): void {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoHead({
  title,
  description,
  path,
  ogType = 'website',
  jsonLd,
}: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes('BEÜN Academy')
      ? title
      : `${title} | BEÜN Academy`;
    document.title = fullTitle;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      description,
    );
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', 'tr_TR');
    upsertMeta(
      'meta[name="twitter:card"]',
      'name',
      'twitter:card',
      'summary_large_image',
    );
    upsertMeta(
      'meta[name="twitter:title"]',
      'name',
      'twitter:title',
      fullTitle,
    );
    upsertMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      description,
    );

    const baseUrlRaw = import.meta.env.VITE_SITE_URL;
    const baseUrl =
      typeof baseUrlRaw === 'string' && baseUrlRaw.trim().length > 0
        ? baseUrlRaw.trim().replace(/\/+$/, '')
        : typeof window !== 'undefined'
          ? window.location.origin
          : null;

    if (baseUrl && path) {
      const normalizedPath = path.startsWith('/') ? path : `/${path}`;
      const canonical = `${baseUrl}${normalizedPath}`;
      upsertCanonical(canonical);
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    }

    const scriptId = 'beun-seo-jsonld';
    const existingScript = document.getElementById(scriptId);
    if (jsonLd) {
      const script =
        existingScript instanceof HTMLScriptElement
          ? existingScript
          : document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, path, ogType, jsonLd]);

  return null;
}
