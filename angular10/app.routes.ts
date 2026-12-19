// This lesson is about Routes!
// Not routers, routes, very different because I actually understand these

import {Routes} from '@angular/router';
import {Home} from './home/home';
import {User} from './user/user';

export const routes: Routes = [
  {
    path:'', // Starts at / by default, aka the root path, as a note, this one's empty because it's the homepage so it's just the main site
    component: Home, // The component that the route displays
    title: 'App Home Page', // This is the page title, guess it's the text that would appear next to the favicon in normal html?
  },

  {
    path:'user', // And here it goes to /user, we don't use a leading dash in angular it seems, ony subsequent ones if I had to guess, example: user/:id
    component: User, // The component is up there on imports, the route displays it
    title: 'User Page',
  },
];
