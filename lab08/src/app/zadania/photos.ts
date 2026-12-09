// Wspólny model galerii zdjęć (z lab07) – używany w zadaniu 3
export type Photo = {
  src: string;
  title: string;
};

export const PHOTOS: Photo[] = [
  { src: 'images/photo1.svg', title: 'Zdjęcie 1' },
  { src: 'images/photo2.svg', title: 'Zdjęcie 2' },
  { src: 'images/photo3.svg', title: 'Zdjęcie 3' },
  { src: 'images/photo4.svg', title: 'Zdjęcie 4' },
  { src: 'images/photo5.svg', title: 'Zdjęcie 5' },
];
