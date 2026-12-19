import {Component} from '@angular/core';
import {User} from './user'; //So here we call user.ts, unsure as to why no .ts at the end, prolly needs it in actual code

@Component({ //app-user is the selector for user.ts, we are passing the name variable over there, also User on imports too, for you need to import it
    // On the component you'll use it as there may be multiple components in a single .ts file
  selector: 'app-root',
  template: ` <app-user name="Alfonso de la Vega"></app-user> `,
  imports: [User],
})
export class App {}
