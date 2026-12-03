// zadanie19
export type Sex = 'Male' | 'Female';

export interface Email {
  value: string;
  category: string;
}

export class Contact {
  constructor(
    public id: string,
    public firstName: string,
    public lastName: string,
    public sex: Sex,
    public emails: Email[],
    public rating: number = 0
  ) {}
}