import {Component} from '@angular/core';
// Property binding
// Best way I can describe this is: If you need your template HTML to read a property stored in the TS section, you need to put the property between brackets
// It won't otherwise, another example would be the src of an image [src]="imageURL" 
// Again, we are not putting a value right off the bat, if we were we'd use the normal one
// We are using a variable from the TS section, or component class/class body
@Component({
  selector: 'app-root',
  styleUrls: ['app.css'],
  template: ` <div [contentEditable]="isEditable"></div> `,
})
export class App {
  isEditable = true;
  
}
