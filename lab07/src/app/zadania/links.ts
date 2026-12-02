// Wspólny model dla zadań 4 i 5 – lista ulubionych stron (rozszerzenie zadania 6 z lab06 o pole opis)
export type Link = {
  name: string;
  url: string;
  description: string;
};

export function createLinks(): Link[] {
  return [
    { name: 'Angular', url: 'https://angular.dev', description: 'Oficjalna dokumentacja frameworka Angular: przewodniki, tutoriale i opis API.' },
    { name: 'MDN Web Docs', url: 'https://developer.mozilla.org', description: 'Dokumentacja technologii webowych (HTML, CSS, JavaScript) prowadzona przez Mozillę.' },
    { name: 'TypeScript', url: 'https://www.typescriptlang.org', description: 'Strona języka TypeScript – podręcznik, playground i informacje o wydaniach.' },
    { name: 'GitHub', url: 'https://github.com', description: 'Serwis do hostowania repozytoriów Git i współpracy nad kodem.' },
    { name: 'Stack Overflow', url: 'https://stackoverflow.com', description: 'Serwis pytań i odpowiedzi dla programistów.' },
  ];
}
