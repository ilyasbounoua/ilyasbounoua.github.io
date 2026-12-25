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

  it('makes the macaw talk on click', async () => {
    const harness = await RouterTestingHarness.create('/');
    const macaw = harness.routeNativeElement?.querySelector('app-macaw');
    const phrases = CONTENT.fr.macawPhrases;
    expect(macaw?.textContent).toContain(phrases[0]);
    for (const phrase of [...phrases.slice(1), phrases[0]]) {
      macaw?.querySelector('button')?.click();
      await harness.fixture.whenStable();
      expect(macaw?.textContent).toContain(phrase);
    }
  });

  it('switches the theme and remembers it', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const harness = await RouterTestingHarness.create('/');
    const button = harness.routeNativeElement?.querySelector<HTMLButtonElement>('header button');
    for (const theme of ['light', 'dark']) {
      button?.click();
      expect(document.documentElement.style.colorScheme).toBe(theme);
      expect(localStorage.getItem('theme')).toBe(theme);
    }
    vi.unstubAllGlobals();
  });
});
