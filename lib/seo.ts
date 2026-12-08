import {
  aboutData,
  contactData,
  educationData,
  experienceData,
  heroData,
  skillsData,
  socialLinks,
} from '@/lib/portfolio-data';

export const SITE_URL = 'https://abdullahsaleem.vercel.app';
export const SITE_NAME = 'Abdullah Saleem Portfolio';
export const PERSON_NAME = 'Abdullah Saleem';
export const PERSON_ROLE = heroData.role;

const currentRole = experienceData.find((job) => job.current) ?? experienceData[0];

const socialProfiles = socialLinks
  .filter((link) => !link.href.startsWith('mailto:'))
  .filter((link) => link.key !== 'whatsapp')
  .map((link) => link.href);

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: PERSON_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/abdullah-photo.jpeg`,
  mainEntityOfPage: SITE_URL,
  jobTitle: PERSON_ROLE,
  description: aboutData.paragraphs[0],
  email: `mailto:${contactData.email}`,
  telephone: contactData.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: contactData.location.split(',')[0].trim(),
    addressRegion: 'Punjab',
    addressCountry: 'PK',
  },
  sameAs: socialProfiles,
  knowsAbout: Array.from(
    new Set(skillsData.categories.flatMap((category) => category.skills))
  ),
  alumniOf: educationData.map((edu) => ({
    '@type': 'CollegeOrUniversity',
    name: edu.institution,
  })),
  hasOccupation: {
    '@type': 'Occupation',
    name: PERSON_ROLE,
    occupationalCategory: '15-1252.00',
    skills: skillsData.categories
      .flatMap((category) => category.skills)
      .slice(0, 12)
      .join(', '),
  },
  ...(currentRole
    ? { worksFor: { '@type': 'Organization', name: currentRole.company } }
    : {}),
  knowsLanguage: ['English', 'Urdu'],
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: 'en',
  publisher: { '@id': `${SITE_URL}/#person` },
};

export const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${SITE_URL}/#profile`,
  url: SITE_URL,
  name: `${PERSON_NAME} | ${PERSON_ROLE}`,
  inLanguage: 'en',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  mainEntity: { '@id': `${SITE_URL}/#person` },
};

export const aboutPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': `${SITE_URL}/about#page`,
  url: `${SITE_URL}/about`,
  name: `About ${PERSON_NAME}`,
  inLanguage: 'en',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  mainEntity: { '@id': `${SITE_URL}/#person` },
};

export const projectsPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE_URL}/projects#page`,
  url: `${SITE_URL}/projects`,
  name: `Projects by ${PERSON_NAME}`,
  inLanguage: 'en',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#person` },
};

export const contactPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  '@id': `${SITE_URL}/contact#page`,
  url: `${SITE_URL}/contact`,
  name: `Contact ${PERSON_NAME}`,
  inLanguage: 'en',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  mainEntity: { '@id': `${SITE_URL}/#person` },
};

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

type ProjectSchemaInput = {
  title: string;
  tagline: string;
  date: string;
  stack: string[];
  slug: string;
  github?: string;
  live?: string;
};

export function projectSchema(project: ProjectSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${SITE_URL}/projects/${project.slug}#work`,
    name: project.title,
    description: project.tagline,
    dateCreated: project.date,
    url: `${SITE_URL}/projects/${project.slug}`,
    author: { '@id': `${SITE_URL}/#person` },
    keywords: project.stack.join(', '),
    ...(project.github ? { codeRepository: project.github } : {}),
    ...(project.live ? { sameAs: project.live } : {}),
  };
}
