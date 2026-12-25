import { Component, computed, DOCUMENT, effect, inject, input } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CONTENT, EMAIL, Lang, PROFILE_LINKS } from '../content';
import { Macaw } from '../macaw/macaw';

@Component({
  imports: [Macaw, RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  readonly lang = input.required<Lang>();
  protected readonly content = computed(() => CONTENT[this.lang()]);
  protected readonly sections = computed(() => [
    { title: this.content().openSourceTitle, items: this.content().openSource },
    { title: this.content().projectsTitle, items: this.content().projects },
  ]);
  protected readonly email = EMAIL;
  protected readonly profileLinks = PROFILE_LINKS;

  private readonly document = inject(DOCUMENT);

  constructor() {
    const meta = inject(Meta);
    effect(() => {
      this.document.documentElement.lang = this.lang();
      meta.updateTag({ name: 'description', content: this.content().description });
    });
  }

  protected toggleTheme(): void {
    const { style } = this.document.documentElement;
    const system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const theme = (style.colorScheme || system) === 'dark' ? 'light' : 'dark';
    style.colorScheme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      return;
    }
  }
}
