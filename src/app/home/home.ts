import {
  afterNextRender,
  Component,
  computed,
  DOCUMENT,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CONTENT, EMAIL, Lang, PROFILE_LINKS } from '../content';
import { Macaw } from '../macaw/macaw';

@Component({
  host: { '(window:scroll)': 'updateScrolled()' },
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
  protected readonly scrolled = signal(false);
  protected readonly showTop = signal(false);
  protected readonly email = EMAIL;
  protected readonly profileLinks = PROFILE_LINKS;

  private readonly document = inject(DOCUMENT);

  constructor() {
    afterNextRender(() => this.updateScrolled());
    const meta = inject(Meta);
    effect(() => {
      this.document.documentElement.lang = this.lang();
      meta.updateTag({ name: 'description', content: this.content().description });
    });
  }

  protected updateScrolled(): void {
    this.scrolled.set(window.scrollY > 0);
    this.showTop.set(window.scrollY > 400);
  }

  protected scrollToTop(): void {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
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
