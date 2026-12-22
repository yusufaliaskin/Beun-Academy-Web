export interface AboutPrinciple {
  id: string;
  title: string;
  description: string;
  iconKey: string;
}

export interface AboutContent {
  title: string;
  lead: string;
  missionTitle: string;
  mission: string;
  visionTitle: string;
  vision: string;
  principles: AboutPrinciple[];
  transparencyNotes: string[];
  targetAudience: string[];
  contactCta: {
    title: string;
    description: string;
    supportEmail: string | null;
    actionLabel: string;
    actionHref: string;
  };
}
