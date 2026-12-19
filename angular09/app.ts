import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
// I'll be honest with you, I didn't really get a grasp of what Routers do
// Only thing I understood is that they are used when a single page is just not enough and 
// Apparently instead of changing the entire page it just changes the content on the same page
// I didn't really notice much happening here but in theory it worked? I'm unsure
@Component({
  selector: 'app-root',
  template: `
    <nav>
      <a href="/">Home</a>
      |
      <a href="/user">User</a>
    </nav>
  <router-outlet />
  `,
  imports: [RouterOutlet],
})
export class App {}
