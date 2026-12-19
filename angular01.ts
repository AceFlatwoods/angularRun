import {Component} from '@angular/core'; // Note: I started counting 3 lessons after the first, so yeah, 8 is the 11th one for example

@Component({
  selector: 'app-root',
  template: ` 
  @if (isServerRunning) {
    <span>Yes, the server is running</span> 
  } @else {
    <span>No, the server is NOT running</span> 
  }
  `,
})

export class App {
  // add the boolean property here
  isServerRunning = false;
}
