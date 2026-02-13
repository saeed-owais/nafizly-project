import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero';

@Component({
    selector: 'app-home-page',
    imports: [HeroComponent],
    template: `
    <app-hero />
  `,
})
export class HomePageComponent { }
