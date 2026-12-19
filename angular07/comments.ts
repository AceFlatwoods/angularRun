import {Component} from '@angular/core';
// Didn't move nothing here, it's just an HTML with 3 list elements, nothing else
@Component({
  selector: 'comments',
  template: `
    <ul>
      <li>Building for the web is fantastic!</li>
      <li>The new template syntax is great</li>
      <li>I agree with the other comments!</li>
    </ul>
  `,
})
export class Comments {}
