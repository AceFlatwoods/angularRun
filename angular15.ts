// Validating forms
// Oh hey remember how we said that it didn't validate for email's @ and domain before?

// Angular provides a set of validation tools. These are imported via the "Validators" import

import {Component} from '@angular/core';
import {FormGroup, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({ // So the important thing here is the disabled property (Yes, property, also called DOM Property, brackets is property binding)
  // If all of the items(?) inside of the profileForm object that are required aren't valid, it disables the button.
  // If the validation is false the [disabled] property is true
  selector: 'app-root',
  template: `
    <form [formGroup]="profileForm">
      <input type="text" formControlName="name" name="name" />
      <input type="email" formControlName="email" name="email" />
      <button type="submit" [disabled]="!profileForm.valid">Submit</button>
    </form>
  `,
  imports: [ReactiveFormsModule],
})
export class App {
profileForm = new FormGroup({
  // Same as before but you'll notice the Validators.required and .email
  // So .required just means it IS required, simple as
  // .email means that it has to follow an email address structure
  // And here you can see why you'd use reactive forms, one of many reasons I'm sure
  
  name: new FormControl('', Validators.required),
  email: new FormControl('', [Validators.required, Validators.email]),
});
}
