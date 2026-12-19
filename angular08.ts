// Optimizing images, just what it says

import {Component} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({ // So we import the component, we call it on imports, then we change the src of images to ngSrc
    //Note: You NEED to specify width and height, you can also just add a "fill" after ngSrc="/logo.svg" but you need the images to be in a container for that
  selector: 'app-user',
  template: `
    <p>Username: {{ username }}</p>
    <p>Preferred Framework:</p>
    <ul>
      <li>
        Static Image:
        <img ngSrc="/logo.svg" alt="Angular logo"  width="32" height="32" priority />
      </li>
      <li>
        Dynamic Image:
        <img [ngSrc]="logoUrl" [alt]="logoAlt" width="32" height="32" />
      </li>
    </ul>
  `,
  imports: [NgOptimizedImage],
}) // There's also "priority", which is just the image that should be loaded first, it's called the LCP Element (Largest Contentful Paint, don't ask)
// It refers to the largest visible content, whether it be a hero banner or the background
// Apparently it's important so your page loads faster, also it's THE element, singular, so it's a priority

// Lastly there's an optional thing they didn't explain well called an image loader, here:
// providers: [provideImgixLoader('https://my.base.url/')],
// From what I understand it appends that to the start of whatever image you add, making it so it gets it from there specifically
// Quite handy, aye, then you'd do 'ngSrc="image.png"' instead of 'ngSrc="https://my.base.url/image.png"'

//"NgOptimizedImage allows you to specify an image loader, which tells the directive how to format URLs for your images. Using a loader allows you to define your images with short, relative URLs:"

export class User {
  logoUrl = '/logo.svg';
  logoAlt = 'Angular logo';
  username = 'aceFlatwoods';
}
