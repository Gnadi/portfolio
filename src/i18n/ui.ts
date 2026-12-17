export const languages = {
    en: 'English',
    de: 'Deutsch',
};

export const defaultLang = 'en';

export const ui = {
    de: {
        'nav.home': 'Zuhause',
        'nav.about': 'Über mich',
    },
} as const;

/** Copy for the project detail pages, in both site languages. */
export const project = {
    en: {
        back: 'All projects',
        visit: 'Visit live site',
        source: 'Source on GitHub',
        sourceShort: 'GitHub',
        blog: 'Read the blog post',
        blogShort: 'Blog post',
        screenshots: 'Screenshots',
        stack: 'Built with',
        close: 'Close image',
        prevImage: 'Previous image',
        nextImage: 'Next image',
        openImage: 'Enlarge image',
        glance: 'At a glance',
        year: 'Year',
        platform: 'Platform',
        topics: 'Topics',
        contents: 'On this page',
        next: 'Next project',
        live: 'Live',
        preview: 'Preview',
        wip: 'Work in Progress',
    },
    de: {
        back: 'Alle Projekte',
        visit: 'Zur Website',
        source: 'Quellcode auf GitHub',
        sourceShort: 'GitHub',
        blog: 'Zum Blogartikel',
        blogShort: 'Blogartikel',
        screenshots: 'Screenshots',
        stack: 'Tech-Stack',
        close: 'Bild schließen',
        prevImage: 'Vorheriges Bild',
        nextImage: 'Nächstes Bild',
        openImage: 'Bild vergrößern',
        glance: 'Auf einen Blick',
        year: 'Jahr',
        platform: 'Plattform',
        topics: 'Themen',
        contents: 'Auf dieser Seite',
        next: 'Nächstes Projekt',
        live: 'Live',
        preview: 'Vorschau',
        wip: 'Work in Progress',
    },
} as const;

export type SiteLang = keyof typeof project;