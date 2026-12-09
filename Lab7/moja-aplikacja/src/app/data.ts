import { Link } from './Model/link';

export function createLinks(): Link[] {
  return [
    { name: 'Angular', url: 'https://angular.dev', description: 'Dokumentacja frameworka Angular.' },
    { name: 'TypeScript', url: 'https://www.typescriptlang.org', description: 'Strona języka TypeScript.' },
    { name: 'MDN', url: 'https://developer.mozilla.org', description: 'Opis technologii internetowych.' },
  ];
}

export const photoUrls = [
  'images/photo1.svg',
  'images/photo2.svg',
  'images/photo3.svg',
  'images/photo4.svg',
];

export function createEmptyLink(): Link {
  return { name: '', url: '', description: '' };
}
