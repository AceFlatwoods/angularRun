
import { Component } from '@angular/core';
import { ReversePipe } from './reverse.pipe';

@Component({ // Lo and behold, that's our custom pipeline there, reverse, see how we are importing it
    selector: 'app-root',
    template: `Reverse Machine: {{ word | reverse }}`,
    imports: [ReversePipe]
})
export class App {
    word = 'Simon was';
}
