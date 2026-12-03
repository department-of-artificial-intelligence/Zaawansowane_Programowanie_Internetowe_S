import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

// zadanie22
@Directive({
  selector: '[zad22FirstLetter]',
  providers: [{ provide: NG_VALIDATORS, useExisting: Zad22FirstLetter, multi: true }]
})
export class Zad22FirstLetter implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    if (control.value === '' || control.value === null || control.value === undefined) {
      return null;
    }
    const firstChar: string = control.value[0];
    return firstChar === firstChar.toUpperCase() ? null : { FirstLetter: true };
  }
}