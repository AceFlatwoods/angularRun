import {Component} from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
  @for (user of users; track user.id) { 
  <p>{{ user.name }}</p>
  }
  `,
})
export class App { //Using @for here, for each user of users (Yes, of, not IN) track the user id (So for each id) we repeat the user.name object
users = [ //the use of track is required, you may use the id or some other unique identifier.
  {id: 0, name: 'Sarah'},
  {id: 1, name: 'Amy'},
  {id: 2, name: 'Rachel'},
  {id: 3, name: 'Jessica'},
  {id: 4, name: 'Poornima'},
];
  
}
