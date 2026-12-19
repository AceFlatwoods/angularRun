// Inject-based dependency injection
// Unsure what I just said means, but I'm pretty sure I only said the last two words, but here we inject CarService's values into app.ts

// Extra note: Apparently it used to be constructor-based on old angular, and it was a doozey, that's why it's inject-based now, it just refers to this: inject()
// Back then you had to make a whole constructor for it, imagine.

// We then run a function that's found over on the other file to get all of the cars and then join them with a space and a star between each one

import {Component, inject} from '@angular/core';
import {CarService} from './car.service';

@Component({
  selector: 'app-root',
  template: `<p>Car Listing: {{ display }}</p>`,
})
export class App {
  carService = inject(CarService); // Here we inject the CarService file, this is the second main thing
  display = this.carService.getCars().join(' ⭐️ '); // And here you can se we get a function that is on carService.getCars() + We join all of the values with that star emoji
}
