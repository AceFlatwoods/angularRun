import {Component, input} from '@angular/core';

@Component({ // So this is the lesson in Component input properties
  selector: 'app-user',
  template: ` <p>The user's name is {{name()}}</p> `,
})
export class User { // With that said it consists of user and app. user is just what the user sees, we also initialize the name input string
  // Then we get the value from app.ts
    //For more info, visit app.ts
  name = input<string>();
}
