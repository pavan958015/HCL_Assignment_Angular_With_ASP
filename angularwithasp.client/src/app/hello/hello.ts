import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hello',
  standalone: false,
  templateUrl: './hello.html',
  styleUrl: './hello.css',
})
export class Hello {
  @Input() apiConnected = true;
  @Input() forecastCount = 5;
  @Input() pizzaCount = 0;

  title = 'Hello from Angular!';
  message = 'This is a basic component rendered inside App.';
}
