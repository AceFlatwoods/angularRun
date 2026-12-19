import {Component, output} from '@angular/core';
// We saw the input, now the Component output properties. This took me a while to get
@Component({ // So we have two parts, the button here and the rest of things on app.js
  selector: 'app-child',
  styles: `
    .btn {
      padding: 5px;
    }
  `,
  template: ` <button class="btn" (click)="addItem()">Add Item</button> `,
}) // As you can see the button's click event is set to addItem()
export class Child {
  addItemEvent = output<string>(); // This right here makes sure that whatever we are outputting is a string, otherwise it gives an error

  addItem(){
    this.addItemEvent.emit('🐢');  // And when calling addItem this sends (emits) something to addItemEvent, 
    // which then does it's thing, checks if it's a string and sends it to the void, for it does not know where
  }
}
