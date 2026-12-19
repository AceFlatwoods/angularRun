import {Component} from '@angular/core';
import {UpperCasePipe} from '@angular/common';

@Component({
  selector: 'app-root',
  template: ` {{ username | uppercase}} `,
  imports: [UpperCasePipe],
})
export class App {
  username = 'yOunGTECh';
}
