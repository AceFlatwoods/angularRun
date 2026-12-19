// Getting form control value
// So in this lesson we get the value from the form, in this case we get the value with this.favoriteFramework
// We could get the value that way and send it to a DB I believe

// Anyways we are using a click function (Which is to say calling a function when clicking) called showFramework() which gives us an alert
// It's just a way to illustrate how it would theoretically save somewhere
// We also link the form to the variable by the name of favoriteFramework thru ngModel as we saw before

import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-user',
  template: `
    <p>Username: {{ username }}</p>
    <p>Framework: {{ favoriteFramework }}</p>
    <label for="framework">
      Favorite Framework:
      <input id="framework" type="text" [(ngModel)]="favoriteFramework" />
    </label>
    <button (click)="showFramework()">Show Framework</button>
  `,
  imports: [FormsModule],
})
export class User {
  favoriteFramework = '';
  username = 'aceFlatwoods';

  showFramework() {
  alert(this.favoriteFramework)
    
  }
}
// But well, this lacks any actual value