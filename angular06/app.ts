import {Component} from '@angular/core';
import {Child} from './child';
// And this is the text part....
@Component({ // Alright so, here we call upon the child selector, the addItemEvent output and we add whatever the $event returns to the items array with addItem
  //As a note $event is a special angular variable that catches whatever it gets from addItem
  selector: 'app-root',
  template: `
    <app-child (addItemEvent)="addItem($event)" />
    <p>🐢 all the way down {{ items.length }}</p>
  `,
  imports: [Child],
})
export class App {
  items = new Array(); //Behold, an array, we store our objects here

  addItem(item: string) { // And here is addItem, we pass it an item over, :string is to make sure it is a string we are getting, otherwise an error appears
    this.items.push(item); // Remember push from JS? Well it's back, we add whatever we got to the last position of the array
    // NOTE: this is used to refer to our class I think, then items to our array, then after we select our array in our App class we use push with the item we got from the output
    console.log(this.items); // And I added this to see the array grow in the console. Also note the use of "this."
  }
}
