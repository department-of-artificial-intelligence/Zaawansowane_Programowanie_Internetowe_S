import { Guid } from './guid';

export type Category = {
  id: Guid;
  name: string;
};

// Wspólna lista kategorii: korzystają z niej przykładowe dane w usłudze i formularz.
// Dzięki temu przy edycji kontaktu jego kategoria jest poprawnie zaznaczona na liście.
export const CATEGORIES: readonly Category[] = [
  { id: 'prywatne', name: 'Prywatne' },
  { id: 'sluzbowe', name: 'Służbowe' },
];
