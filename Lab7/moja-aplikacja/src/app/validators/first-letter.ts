import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[firstLetter]',
  providers: [{ provide: NG_VALIDATORS, useExisting: FirstLetter, multi: true }]
})
export class FirstLetter implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    if (control.value === '' || control.value === null)
      return null;
    return FirstLetter.isValid(control.value[0]) ? null : { FirstLetter: true };
  }

  private static isValid(letter: string) {
    return letter === letter.toUpperCase();
  }
}
