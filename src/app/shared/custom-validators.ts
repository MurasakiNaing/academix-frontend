import { AbstractControl, FormArray, ValidationErrors, ValidatorFn } from "@angular/forms";

export function whiteSpaceValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const isWhiteSpace = (control.value || '').trim().length === 0;
        return isWhiteSpace ? { whitespace: true } : null;
    }
}

export function minSelectedCheckboxes(min = 1) {
  return (formArray: AbstractControl): ValidationErrors | null => {
    const totalSelected = (formArray as FormArray).controls.reduce((prev, control) => {
      return prev + (control.value ? 1 : 0);
    }, 0);
    return totalSelected < min ? { minSubjects: true } : null;
  }
}