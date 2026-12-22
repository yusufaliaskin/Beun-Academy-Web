export type JsonLdObject = Record<string, unknown>;

export interface OrganizationJsonLdInput {
  name: string;
  url?: string | null;
  logo?: string | null;
  description?: string;
}

export function buildOrganizationJsonLd(
  input: OrganizationJsonLdInput,
): JsonLdObject {
  const data: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: input.name,
  };

  if (input.url) data.url = input.url;
  if (input.logo) data.logo = input.logo;
  if (input.description) data.description = input.description;

  return data;
}

export interface SoftwareAppJsonLdInput {
  name: string;
  version: string;
  downloadUrl: string;
  operatingSystem: string;
  applicationCategory?: string;
  fileSizeBytes?: number | null;
  datePublished?: string | null;
  description?: string;
}

export function buildSoftwareApplicationJsonLd(
  input: SoftwareAppJsonLdInput,
): JsonLdObject {
  const data: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: input.name,
    softwareVersion: input.version,
    downloadUrl: input.downloadUrl,
    operatingSystem: input.operatingSystem,
    applicationCategory: input.applicationCategory ?? 'EducationalApplication',
  };

  if (input.fileSizeBytes && input.fileSizeBytes > 0) {
    data.fileSize = `${(input.fileSizeBytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  if (input.datePublished) data.datePublished = input.datePublished;
  if (input.description) data.description = input.description;

  return data;
}

export interface FaqJsonLdItem {
  question: string;
  answer: string;
}

export function buildFaqPageJsonLd(items: FaqJsonLdItem[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export interface BreadcrumbJsonLdItem {
  name: string;
  itemUrl?: string;
}

export function buildBreadcrumbListJsonLd(
  items: BreadcrumbJsonLdItem[],
): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, idx) => {
      const listItem: JsonLdObject = {
        '@type': 'ListItem',
        position: idx + 1,
        name: entry.name,
      };
      if (entry.itemUrl) listItem.item = entry.itemUrl;
      return listItem;
    }),
  };
}
