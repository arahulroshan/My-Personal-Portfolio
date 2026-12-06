export interface CertificationItem {
  id: string;
  index: string;
  issuer: string;
  title: string;
  meta: string[];
  description: string;
  /**
   * Optional path to your actual certificate image (e.g. `/certificates/nptel-python.jpg`).
   * Leave null to use the bespoke dark-glass certificate plate (or upload a preview in-browser).
   */
  imageUrl: string | null;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-joy-of-computing',
    index: '01',
    issuer: 'NPTEL',
    title: 'The Joy of Computing using Python',
    meta: ['Year: 2026', 'Score: 55%'],
    description:
      'Completed foundational computational thinking and Python problem-solving coursework under the NPTEL program.',
    imageUrl: null,
  },
  {
    id: 'mongodb-unstop',
    index: '02',
    issuer: 'MongoDB · Unstop',
    title: 'MongoDB – Unstop Video Course and Quiz Certificate',
    meta: ['NoSQL & Document Databases'],
    description:
      'Completed the MongoDB video curriculum and assessment covering document modeling, CRUD queries, and collections.',
    imageUrl: null,
  },
];
