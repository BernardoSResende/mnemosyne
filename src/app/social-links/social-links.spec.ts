import { TestBed } from '@angular/core/testing';

import { SOCIAL_LINKS, SocialLinks } from './social-links';

describe('SocialLinks', () => {
  it('renders one labelled link per profile, opening in a new tab', async () => {
    const fixture = TestBed.createComponent(SocialLinks);
    await fixture.whenStable();
    const links = (fixture.nativeElement as HTMLElement).querySelectorAll('a');

    expect(links.length).toBe(SOCIAL_LINKS.length);
    links.forEach((a, i) => {
      expect(a.getAttribute('href')).toBe(SOCIAL_LINKS[i].href);
      expect(a.getAttribute('aria-label')).toBe(SOCIAL_LINKS[i].label);
      expect(a.getAttribute('rel')).toContain('noopener');
    });
  });
});
