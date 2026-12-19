// Dependency Injection (DI)
// We shall make an injectable service, skip to update 3 as the rest is just random comments I made while understanding this
// " Consider dependency injection to be the ability for Angular to provide resources you need for your application at runtime. 
// A dependency could be a service or some other resources."

// So, like an API?
// Eh, not quite, it's more like literally injecting an entire other code inside a code from what I'm seeing
// So you can have a page, and if you want you can inject another page in the middle of it, like a calculator or something
// Then again wouldn't that be a component? 'Tis weird for I

//Update 3: Yeah nevermind, it literally is just injecting stuff like functions and variables from what I'm seeing
// Components are more like... UI injections? Yeah, I'll go with that, DI it's more like logic-y injections

import {Service} from '@angular/core';

@Service() //Marks the class as a service and notifies the DI (Dependency Injection) system  that CarService can be accessed anywhere in the application 
// (Yes, the entirety of it, 'tis handy)
// (it also says there's a way to scope it to specific routes or components instead of globally/on root with "autoProvided:false" 
// (Remember "on root "is globally/on the top level injector that covers the entire application))
export class CarService {
  cars = ['Sunflower GT', 'Flexus Sport', 'Sprout Mach One'];

  getCars(): string[] { //So, the ": string[]" it's just telling the function what it is supposed to return, which is an array of strings
    // The sintax is functionName(InputsHere): dataReturnType
    // Input can be empty like here, guessing the 2 dots are a separator and are necessary
    return this.cars;
  }

  getCar(id: number) { // And this is just telling it that we are to get a value, this value is "id" and it's supposed to be a number
    return this.cars[id];
  }
}
