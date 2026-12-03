import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

// zadanie18
@Directive({
  selector: '[zad18FirstLetter]',
  providers: [{ provide: NG_VALIDATORS, useExisting: Zad18FirstLetter, multi: true }]
})
export class Zad18FirstLetter implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    if (control.value === '' || control.value === null || control.value === undefined) {
      return null;
    }
    const firstChar: string = control.value[0];
    return firstChar === firstChar.toUpperCase() ? null : { FirstLetter: true };
  }
}