// Deferrable Views! We've seen this before in our job, it's just not loading everything right away, 
// maybe holding onto the ones that aren't on the viewport yet, maybe waiting for the rest to load before loading them, who knows!
// But yeah, it's just that, deferred loading

import {Component} from '@angular/core';
import {Comments} from './comments';

@Component({ //Massive section at first because it only starts loading the deferred elements when they are in the viewport
  selector: 'app-root',
  template: `
    <div>
      <h1>How I feel about Angular</h1>
      <article>
    <p>
      Angular is my favorite framework, and this is why. Angular has the coolest deferrable view
      feature that makes defer loading content the easiest and most ergonomic it could possibly be.
      The Angular community is also filled with amazing contributors and experts that create excellent
      content. The community is welcoming and friendly, and it really is the best community out there.
    </p>
    <p>
      I can't express enough how much I enjoy working with Angular. It offers the best developer
      experience I've ever had. I love that the Angular team puts their developers first and takes
      care to make us very happy. They genuinely want Angular to be the best framework it can be, and
      they're doing such an amazing job at it, too. This statement comes from my heart and is not at
      all copied and pasted. In fact, I think I'll say these exact same things again a few times.
    </p>
    <p>
      Angular is my favorite framework, and this is why. Angular has the coolest deferrable view
      feature that makes defer loading content the easiest and most ergonomic it could possibly be.
      The Angular community is also filled with amazing contributors and experts that create excellent
      content. The community is welcoming and friendly, and it really is the best community out there.
    </p>
    <p>
      I can't express enough how much I enjoy working with Angular. It offers the best developer
      experience I've ever had. I love that the Angular team puts their developers first and takes
      care to make us very happy. They genuinely want Angular to be the best framework it can be, and
      they're doing such an amazing job at it, too. This statement comes from my heart and is not at
      all copied and pasted. In fact, I think I'll say these exact same things again a few times.
    </p>
    <p>
      Angular is my favorite framework, and this is why. Angular has the coolest deferrable view
      feature that makes defer loading content the easiest and most ergonomic it could possibly be.
      The Angular community is also filled with amazing contributors and experts that create excellent
      content. The community is welcoming and friendly, and it really is the best community out there.
    </p>
    <p>
      I can't express enough how much I enjoy working with Angular. It offers the best developer
      experience I've ever had. I love that the Angular team puts their developers first and takes
      care to make us very happy. They genuinely want Angular to be the best framework it can be, and
      they're doing such an amazing job at it, too. This statement comes from my heart and is not at
      all copied and pasted.
    </p>
</article>
      @defer{ 
        <comments />
      } @placeholder {
        <p>Future comments</p>
      } @loading (minimum 2s) {
        <p>Loading comments...</p>
      }
      
    </div>
  `,
  imports: [Comments],
}) // So, defer is the main thing, but it needs a placeholder for when it is not loading what's inside 
// By default it does not load the data until the rest of the page is loaded (on idle), you can also do "@defer (on viewport)" if ya want
// and then a @loading for when the user scrolls down enough, @loading has a minimum of seconds it has to show for (Optionally), here's 2 seconds
export class App {}
