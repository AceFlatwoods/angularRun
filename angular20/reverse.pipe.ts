// Creating custom pipes
// Or laying pipes as the British might say
// So far we've used built in pipes, which is to say built in classes (Which contain functions and the like),
// we're now making a pipe, which, again, is a class
// This time it's the reverse pipe! A class with a function that reverses a string, simple as

// A pipe is just a class with a @Pipe decorator, decorators are sorta like wrappers, they tell Angular what it is and how to connect it or something amongst those lines
import { Pipe, PipeTransform } from '@angular/core'; // Pipe Imports

@Pipe({ // The name here is what's used in the template section to call it
    name: 'reverse',
})
export class ReversePipe implements PipeTransform { // And this is just a reverse string FOR, it has a PipeTransform which is a sort of  to ensure this is a pipe
    // with that said, we HAVE to have a transform in here to sign the contract/ seal it, idk the terminology
    // At the start it says that we are transforming a value that's a string into a string
    transform(value: string): string { // Transform by itself is nothing special, but the @Pipe looks for it when we call it with the | sign
        // And Angular calls something like "reversePipe.transform('hello')" apparently, that's what the transform is for
        // We are just wrapping it in the pipe by the name of reverse
        let reverse = '';
        for (let i = value.length - 1; i >= 0; i--) {
            reverse += value[i];
        }
        return reverse;
    }
}
// And that's it for the angular.dev course
// Moving onto making a page or converting one