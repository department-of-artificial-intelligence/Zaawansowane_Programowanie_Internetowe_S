export type Zdjecie = {
  adres: string;
  opis: string;
};

// pliki leżą w folderze public/galeria, więc są dostępne pod adresem /galeria/...
export const ZDJECIA: readonly Zdjecie[] = [
  { adres: 'galeria/zdjecie-1.svg', opis: 'Góry' },
  { adres: 'galeria/zdjecie-2.svg', opis: 'Morze' },
  { adres: 'galeria/zdjecie-3.svg', opis: 'Las' },
  { adres: 'galeria/zdjecie-4.svg', opis: 'Pustynia' },
  { adres: 'galeria/zdjecie-5.svg', opis: 'Miasto nocą' },
];
