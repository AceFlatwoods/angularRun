// Pipes
// Alright so, Pipes seem to be just functions that are used to transform data directly in templates (AKA the HTML part)
// As a reminder, functions usually work like the ones on the angular17 file, 
// they run in TS and save the value to a variable, then that value is called/invoked in the template, here we straight up run it in template


import {Component} from '@angular/core';
import {UpperCasePipe, LowerCasePipe} from '@angular/common';

@Component({ // Syntax is "variable | pipeYouAreUsing", so yeah, we finally found another use for that pipe sign thing other than for "ORs"
  // In this case we are importing UpperCasePipe, a Pipe that already exists in Angular, it uppercases whatever value we give it
  selector: 'app-root',
  template: ` {{ username | uppercase}} `,
  imports: [UpperCasePipe, LowerCasePipe],
}) // Also added LowerCasePipe, so you can lower case it if ya want
export class App {
  username = 'aCE flatWOods';
}
// Not to be confused with pipelines