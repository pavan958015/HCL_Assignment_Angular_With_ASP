import { Component } from '@angular/core';

@Component({
  selector: 'app-hello',
  standalone: false,
  templateUrl: './hello.html',
  styleUrl: './hello.css',
})
export class Hello {
  title = 'Hello from Angular!';
  message = 'This is a basic component rendered inside App.';
}
