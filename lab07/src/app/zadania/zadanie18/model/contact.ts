export type Guid = string;

export function createGuid(): Guid {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

export type Sex = 'Male' | 'Female';

export type Category = {
  id: string;
  name: string;
};

export class Email {
  constructor(
    public value: string,
    public category: Category,
  ) {}
}

export class Contact {
  constructor(
    public id: Guid,
    public firstName: string,
    public lastName: string,
    public sex: Sex,
    public emails: Email[],
    public age?: number,
    public rating = 0, // zadanie 19: ocena przechowywana razem z kontaktem
  ) {}
}
