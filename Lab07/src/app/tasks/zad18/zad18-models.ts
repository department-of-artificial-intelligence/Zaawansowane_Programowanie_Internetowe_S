// zadanie18
export type Sex = 'Male' | 'Female';

export function createGuid(): string {
  return crypto.randomUUID();
}

export interface Category {
  id: string;
  name: string;
}

export class Email {
  constructor(
    public value: string,
    public category: Category
  ) {}
}

export class Contact {
  constructor(
    public id: string,
    public firstName: string,
    public lastName: string,
    public sex: Sex,
    public emails: Email[],
    public age?: number
  ) {}
}