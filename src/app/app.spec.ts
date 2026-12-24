import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { CONTENT } from './content';

describe('routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
  });

  it.each([
    ['/', 'fr'],
    ['/en', 'en'],
    ['/project/2026-PEPS', 'fr'],
    ['/en/project/2026-PEPS', 'en'],
  ] as const)('renders %s in %s', async (url, lang) => {
    const harness = await RouterTestingHarness.create(url);
    expect(harness.routeNativeElement?.textContent).toContain(CONTENT[lang].intro);
    expect(document.documentElement.lang).toBe(lang);
  });
});
