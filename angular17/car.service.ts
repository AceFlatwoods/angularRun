import {Service} from '@angular/core';

@Service() // And remember, @Service converts the class into an injectable one, this is the main thing
export class CarService {
  cars = ['Sunflower GT', 'Flexus Sport', 'Sprout Mach One'];

  getCars(): string[] { // Here's get cars, it returns an array of strings with all the cars in the array, if there's a number in the array or if it ain't an array it gives an error btw
    // The sintax is functionName(InputsHere): dataReturnType
    return this.cars; // Return the cars variable that is in this class
  }

  getCar(id: number) { // And with this one we get a specific car
    return this.cars[id];
  }
}
