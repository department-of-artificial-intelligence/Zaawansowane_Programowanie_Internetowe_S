export type Strona = {
  id: number;
  nazwa: string;
  adres: string;
  opis: string;
};

export function przykladoweStrony(): Strona[] {
  return [
    { id: 1, nazwa: 'Dokumentacja Angular', adres: 'https://angular.dev',
      opis: 'Oficjalna dokumentacja frameworka: przewodniki, samouczki i opis API, m.in. signals i formularzy.' },
    { id: 2, nazwa: 'Dokumentacja TypeScript', adres: 'https://www.typescriptlang.org/docs/',
      opis: 'Podręcznik języka TypeScript: typy, generyki, klasy, moduły i konfiguracja kompilatora.' },
    { id: 3, nazwa: 'Bootstrap', adres: 'https://getbootstrap.com',
      opis: 'Biblioteka CSS z gotowymi komponentami interfejsu: karty, listy, formularze i okna modalne.' },
    { id: 4, nazwa: 'MDN Web Docs', adres: 'https://developer.mozilla.org/pl/',
      opis: 'Dokumentacja technologii webowych: HTML, CSS i JavaScript, z przykładami i tabelami zgodności.' },
  ];
}
