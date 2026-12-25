import { Component, computed, DOCUMENT, effect, inject, input } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CONTENT, Lang, PROFILE_LINKS } from '../content';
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
  protected readonly profileLinks = PROFILE_LINKS;

  constructor() {
    const document = inject(DOCUMENT);
    const meta = inject(Meta);
    effect(() => {
      document.documentElement.lang = this.lang();
      meta.updateTag({ name: 'description', content: this.content().description });
    });
  }
}
