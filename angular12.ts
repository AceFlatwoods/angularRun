// Forms!
// Y'know 'em, you love 'em. There's two types here, reactive and template driven. This one is the later

import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms'; // Forms import

@Component({
  selector: 'app-user',
  template: `
    <p>Username: {{ username }}</p>
    <p>{{ username }}'s favorite framework: {{ favoriteFramework }}</p>
    <label for="framework">Favorite Framework:
    <input id="framework" type="text" [(ngModel)]="favoriteFramework"/> 
    </label>
  `,
  imports: [FormsModule],
}) //[(ngModel)]="favoriteFramework"/>  binds the favFramework property, which is to say it connects them like how the label for connects the input id.
// In this case anything that is written there shows in the favoriteFramework variable which is then sent to that one p
// And the opposite is true too, if anything is written in the variable it shows up in the form
export class User {
  username = 'Ace Flatwoods';
  favoriteFramework = '';
}
// Or maybe it was thunder or the rythm of the rain...