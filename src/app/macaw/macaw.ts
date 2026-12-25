import { Component, computed, input, signal } from '@angular/core';

@Component({
  selector: 'app-macaw',
  styleUrl: './macaw.css',
  templateUrl: './macaw.html',
})
export class Macaw {
  readonly label = input.required<string>();
  readonly phrases = input.required<string[]>();
  protected readonly clicks = signal(0);
  protected readonly phrase = computed(() => this.phrases()[this.clicks() % this.phrases().length]);

  protected talk(): void {
    this.clicks.update((clicks) => clicks + 1);
  }
}
