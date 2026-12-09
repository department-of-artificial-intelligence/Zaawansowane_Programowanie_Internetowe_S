import { Email } from './email';
import { Guid } from './guid';

export type Sex = 'Male' | 'Female';

export class Contact {

  constructor(public id: Guid,
              public firstName: string,
              public lastName: string,
              public sex: Sex,
              public emails: Email[],
              public age: number
  ) {}
}
