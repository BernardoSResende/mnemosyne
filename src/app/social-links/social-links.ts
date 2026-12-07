import { Component } from '@angular/core';

export interface SocialLink {
  id: 'linkedin' | 'github' | 'instagram';
  label: string;
  href: string;
  iconUrl: string;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/bernardoo-resende/',
    iconUrl: '/social/logoLinkedin.png',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/BernardoSResende',
    iconUrl: '/social/logoGithub.png',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/bernardoo_sr/',
    iconUrl: '/social/logoInsta.png',
  },
];

/**
 * The LinkedIn / GitHub / Instagram icons, shared by the menu and the chapter pages.
 * The parent places it and sizes it through CSS variables set on an ancestor:
 * `--social-size`, `--social-gap`, `--social-direction` (row | column).
 */
@Component({
  selector: 'app-social-links',
  standalone: true,
  templateUrl: './social-links.html',
  styleUrls: ['./social-links.scss'],
})
export class SocialLinks {
  readonly links = SOCIAL_LINKS;
}
