// Reactive Forms
// And now, reactive forms, the difference between these and template driven forms is that template driven ones are defined on the template HTML section
// And reactive ones run on the TS section

//Incorrect but still leaving it
// A clear example it's on this same form, we are using type="email" but when inputting something that ain't an email it goes thru
// This is due to us using Angular and not going thru the usual email type check on HTML

// NOTE ON THE ABOVE: Actually that happens because of ngSubmit, not type apparently
// I was also told both run in angular, but the template ones are defined in the template HTML (From component), meanwhile the others are defined in the TS section
// Guess if they are defined in HTML JS would be necessary in a raw page (If we are making a SPA, otherwise plain HTML would just reload the entire thing)
// Anyways, since we are using Angular we can just do all the necessary stuff in this same page and we don't have to reload it

// Overall it seems that these are more... customizable, also harder to set up, but I guess if it's a form that constantly changes or it's complicated it makes sense
// Otherwise if it's a simple one like this one it'd be better to use template driven I believe? Don't quote me on that though


import {Component} from '@angular/core';

import { ReactiveFormsModule, FormControl, FormGroup  } from '@angular/forms';


@Component({
  selector: 'app-root',
  template: `
    <form [formGroup]="profileForm" (ngSubmit)="handleSubmit()"> <!--So... This is where we use the formGroup, on the form, yeah, you get it, it's just basic linking. And the submit action is nbSubmit calling handleSubmit() which shows an alert.-->
      <label>
        Name <!--Then there's the formControlNames linked to the names on the profileForm object (Or group I guess)-->
        <input type="text" formControlName="name" />
      </label>
      <label>
        Email <!-- Also I found out it doesn't check for email stuff like @ or domain, it kinda just lets anything pass thru unlike regular HTML, interesting. -->
        <input type="email" formControlName="email" />
      </label>
      <button type="submit">Submit</button>
    </form>

  <h2>Profile Form</h2> <!--And this is how we access the values of a form, the formGroup name, specify that it's a value and then the name of said value-->
  <p>Name: {{ profileForm.value.name }}</p>
  <p>Email: {{ profileForm.value.email }}</p>
  `,
  imports: [ReactiveFormsModule],
})
export class App {
profileForm = new FormGroup({ // FormGroup class exists to serve as a grouping of form controls into a helpful object that makes handling large forms more convenient for devs (Idk, I guess it just means that all of these controls are made into a single object / group`, so I guess it's how we tell the system that these are all related to eachother, guess it's useful for when we send info and we have multiple forms)
    name: new FormControl(''), //FormControl class is used to represent the form controls (Inputs)
    email: new FormControl(''),
  });

  handleSubmit(){ // profileForm here, I guess it's because we are inside and we can call it like that? Unsure why we call it by it's name on template but not here
    alert(this.profileForm.value.name + ' - ' + this.profileForm.value.email)
  }
  
}
// And with all that... I still don't know the exact difference between these and template driven ones
// I guess these use angularComponents? Or whate'er they are called, imports, instead of the regular HTML logic
// Guess the most important takeaway is the FormGroup, I guess it'd be easier to get info from them if they get big enough

//Old text, see start of this for actual explanation