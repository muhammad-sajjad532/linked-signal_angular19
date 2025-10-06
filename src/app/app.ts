import { Component, linkedSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LinkedSignal } from './linked-signal/linked-signal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LinkedSignal],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = linkedSignal(() => 'linked_signal');
}
//check where is error