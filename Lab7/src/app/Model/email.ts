import { Category } from './category';

export class Email {
  constructor(
    public value: string,
    public category: Category
  ) {}
}