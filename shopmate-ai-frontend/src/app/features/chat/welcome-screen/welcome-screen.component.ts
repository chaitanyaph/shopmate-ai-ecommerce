import { Component, output } from '@angular/core';

interface Suggestion {
  emoji: string;
  text: string;
}

@Component({
  selector: 'app-welcome-screen',
  standalone: true,
  templateUrl: './welcome-screen.component.html',
})
export class WelcomeScreenComponent {
  readonly suggestionSelected = output<string>();

  protected readonly suggestions: Suggestion[] = [
    { emoji: '💻', text: 'Find a laptop under ₹80,000' },
    { emoji: '📱', text: 'Best smartphone under ₹50,000' },
    { emoji: '🎧', text: 'Recommend headphones for travel' },
    { emoji: '🎮', text: 'Find a gaming laptop with 16GB RAM' },
    { emoji: '📷', text: 'Best camera for beginners' },
    { emoji: '🛒', text: 'Show my cart' },
  ];

  select(suggestion: Suggestion): void {
    this.suggestionSelected.emit(suggestion.text);
  }
}
