// عنوان الصفحة والوصف والـcanonical والـschema — لكل شاشة على حدة.
// كل حاجة هنا بتتغيّر في الـhead وقت التنقّل، والزاحف بيقراها بعد ما الصفحة تشتغل.

import { useEffect } from 'react';

export const SITE = (import.meta.env.VITE_SITE_URL || 'https://dodt-elkotob.vercel.app').replace(/\/+$/, '');
export const SITE_NAME = 'دودة الكتب';
export const DEFAULT_IMAGE = `${SITE}/og.png`;

export type SeoInput = {
    title: string;
    description: string;
    path: string;
    robots?: 'index' | 'noindex';
    image?: string;
    type?: 'website' | 'article';
    jsonLd?: Record<string, unknown>[];
};

const setMeta = (key: string, content: string, attr: 'name' | 'property' = 'name') => {
    let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
};

const setLink = (rel: string, href: string) => {
    let tag = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
    if (!tag) {
        tag = document.createElement('link');
        tag.setAttribute('rel', rel);
        document.head.appendChild(tag);
    }
    tag.setAttribute('href', href);
};

export function applySeo(input: SeoInput) {
    const url = `${SITE}${input.path === '/' ? '/' : input.path}`;
    const image = input.image || DEFAULT_IMAGE;
    document.title = input.title;
    setMeta('description', input.description);
    setMeta('robots', input.robots === 'noindex' ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    setLink('canonical', url);
    setMeta('og:site_name', SITE_NAME, 'property');
    setMeta('og:type', input.type || 'website', 'property');
    setMeta('og:title', input.title, 'property');
    setMeta('og:description', input.description, 'property');
    setMeta('og:url', url, 'property');
    setMeta('og:image', image, 'property');
    setMeta('og:image:width', '1200', 'property');
    setMeta('og:image:height', '630', 'property');
    setMeta('og:locale', 'ar_EG', 'property');
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', input.title);
    setMeta('twitter:description', input.description);
    setMeta('twitter:image', image);

    const id = 'ld-json-page';
    document.getElementById(id)?.remove();
    if (input.jsonLd && input.jsonLd.length) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = id;
        script.textContent = JSON.stringify(input.jsonLd.length === 1 ? input.jsonLd[0] : input.jsonLd);
        document.head.appendChild(script);
    }
}

export function useSeo(input: SeoInput) {
    const key = JSON.stringify(input);
    useEffect(() => {
        applySeo(JSON.parse(key) as SeoInput);
    }, [key]);
}

// ===== مساعدات الـschema =====

export const organizationLd = () => ({
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: SITE_NAME,
    url: SITE,
    logo: `${SITE}/og.png`,
    description: 'منصة أسئلة اختيار من متعدد على مناهج وزارة التربية والتعليم المصرية، بالمرحلة والصف والمادة.',
    areaServed: 'EG',
    inLanguage: 'ar',
});

export const websiteLd = () => ({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE,
    inLanguage: 'ar',
});

export const courseLd = (input: { name: string; description: string; path: string; provider?: string }) => ({
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: input.name,
    description: input.description,
    url: `${SITE}${input.path}`,
    inLanguage: 'ar',
    isAccessibleForFree: true,
    provider: { '@type': 'Organization', name: input.provider || SITE_NAME, url: SITE },
});

export const quizLd = (input: { name: string; path: string; questions: number; about?: string }) => ({
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: input.name,
    url: `${SITE}${input.path}`,
    inLanguage: 'ar',
    ...(input.about ? { about: input.about } : {}),
    ...(input.questions > 0 ? { numberOfQuestions: input.questions } : {}),
    isAccessibleForFree: true,
    educationalLevel: 'school',
});

export const breadcrumbLd = (trail: { name: string; path: string }[]) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: `${SITE}${item.path}`,
    })),
});
