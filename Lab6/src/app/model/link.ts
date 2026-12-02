export type Link = {
  nazwa: string;
  adres: string;
};

export const ULUBIONE_LINKI: readonly Link[] = [
  { nazwa: 'Dokumentacja Angular', adres: 'https://angular.dev' },
  { nazwa: 'Dokumentacja TypeScript', adres: 'https://www.typescriptlang.org/docs/' },
  { nazwa: 'Dokumentacja RxJS', adres: 'https://rxjs.dev' },
  { nazwa: 'MDN Web Docs', adres: 'https://developer.mozilla.org/pl/' },
  { nazwa: 'Dokumentacja .NET', adres: 'https://learn.microsoft.com/dotnet/' },
];
