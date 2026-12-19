import {Component} from '@angular/core';
// This is Event Handling
// So far I know (mouseover) and (click)
// It's as simple as it seems, add an action between parenthesis, then what function if calls
@Component({
  selector: 'app-root',
  template: `
    <section (mouseover)=showSecretMessage()>
      There's a secret message for you, hover to reveal 👀
      {{ message }}
    </section>
  `,
})
export class App {
  message = '';

  showSecretMessage() {this.message = 'Way to go 🚀';} //Unsure as to why we're using this.message here though
  //Oh nevermind, it ALWAYS shows the message, the function just changes the messages from being an empty string to having some text
}
