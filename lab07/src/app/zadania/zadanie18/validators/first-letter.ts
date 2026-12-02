import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

// Własny walidator: wartość musi zaczynać się wielką literą
@Directive({
  selector: '[firstLetter]',
  providers: [{ provide: NG_VALIDATORS, useExisting: FirstLetter, multi: true }],
})
export class FirstLetter implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    if (control.value === '' || control.value === null || control.value === undefined) {
      return null; // pusty tekst obsługuje walidator "required"
    }
    return FirstLetter.isValid(String(control.value)[0]) ? null : { FirstLetter: true };
  }

  private static isValid(letter: string) {
    // druga część odrzuca cyfry i znaki, które nie mają wielkiej/małej litery
    return letter === letter.toUpperCase() && letter !== letter.toLowerCase();
  }
}
