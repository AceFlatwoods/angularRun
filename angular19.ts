// Formatting Data with Pipes
// SO, you know how you can pass parameters to a function? Well it's the same with pipes
// The syntax is  "   variable | pipeYouAreUsing: 'parametersPassingToPipe'   "

import { Component } from '@angular/core';
import { DecimalPipe, DatePipe, CurrencyPipe } from '@angular/common';

@Component({ //So, we are using 3 pipes here as you can see on the imports down there
    // First one has a funky format, it's called digitsInfo parameter which is {minIntegerDigits}.{minFractionDigits}-{maxFractionDigits}. Read as 1.0-0 if you want
    // Then there's date, without the pipe it shows the good 'ole unix timestamp full date, but there's also medium (Month number, year) and the default one (I do not know of others yet)
    // Lastly there's the currency pipe, it just unshifts a $ to the int
    selector: 'app-root',
    template: `
    <ul>
      <li>Number with "decimal" {{ num | number: '3.2-2'}}</li>
      <li>Date with "date" {{ birthday | date: 'medium'}}</li>
      <li>Currency with "currency" {{ cost | currency}}</li>
    </ul>
  `,
    imports: [DecimalPipe, DatePipe, CurrencyPipe],
})
export class App {
    num = 103.1234;
    birthday = new Date(2023, 3, 2);
    cost = 4560.34;
}
// How can you leave me? Can't you see my tears?