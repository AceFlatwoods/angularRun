// "Use RouterLink for Navigation"
// Just like routers I am unsure of what to make of this other than the fact that it results in faster loading times (No blinking between pages)

import {Component} from '@angular/core';
import {RouterOutlet, RouterLink} from '@angular/router'; //You can import multiple things from the same place, wonder if you can do a *

@Component({ // In here we change the src for routerLink, If I had to guess it's not blinking anymore because instead of using a src and technically changing page
    // It now uses the special routerLink feature or whatever it's called to load it faster, how? No idea, Angular magic but that's what it does
   
    // From Gemini: RouterLink is a directive that hijacks the <a> tag's click event. 
    // It calls event.preventDefault() to stop the browser's default reload behavior, updates the browser URL via the History API, 
    // and tells <router-outlet /> to swap the component in memory.
  selector: 'app-root',
  template: `
    <nav>
      <a routerLink="/">Home</a>
      |
      <a routerLink="/user">User</a>
    </nav>
    <router-outlet />
  `,
  imports: [RouterOutlet, RouterLink],
}) //Also you can put multiple imports like that
export class App {}
