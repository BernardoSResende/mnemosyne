import { Component, HostListener, computed, signal } from '@angular/core';
import { CHAPTERS } from '../chapters.data';
import { ODYSSEY_SLIDES } from './odyssey.content';
import { STRIPES } from './odyssey.stripes';

const SWIPE_THRESHOLD = 50; // px

@Component({
  selector: 'app-odyssey',
  templateUrl: './odyssey.html',
  styleUrl: './odyssey.scss',
  host: {
    '[style.--odyssey-primary]': 'chapter.primaryColor',
    '[style.--odyssey-secondary]': 'chapter.secondaryColor',
    '[style.--odyssey-title-font]': 'chapter.titleFont',
  },
})
export class Odyssey {
  readonly chapter = CHAPTERS.find((c) => c.id === 'odyssey')!;
  readonly stripes = STRIPES;
  readonly slides = ODYSSEY_SLIDES;

  readonly index = signal(0);
  readonly counter = computed(
    () =>
      `${String(this.index() + 1).padStart(2, '0')} / ${String(this.slides.length).padStart(2, '0')}`,
  );

  private swipeStartX: number | null = null;

  next(): void {
    this.index.update((i) => (i + 1) % this.slides.length);
  }

  prev(): void {
    this.index.update((i) => (i - 1 + this.slides.length) % this.slides.length);
  }

  goTo(i: number): void {
    this.index.set(i);
  }

  @HostListener('document:keydown.arrowright')
  onArrowRight(): void {
    this.next();
  }

  @HostListener('document:keydown.arrowleft')
  onArrowLeft(): void {
    this.prev();
  }

  onPointerDown(event: PointerEvent): void {
    this.swipeStartX = event.clientX;
  }

  onPointerUp(event: PointerEvent): void {
    if (this.swipeStartX === null) return;
    const dx = event.clientX - this.swipeStartX;
    this.swipeStartX = null;
    if (Math.abs(dx) < SWIPE_THRESHOLD) return;
    if (dx < 0) this.next();
    else this.prev();
  }
}
