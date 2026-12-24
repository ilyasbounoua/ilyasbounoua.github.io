import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, DOCUMENT, effect, inject, input } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CONTENT, Lang, PROFILE_LINKS } from '../content';

@Component({
  imports: [NgTemplateOutlet, RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  readonly lang = input.required<Lang>();
  protected readonly content = computed(() => CONTENT[this.lang()]);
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
