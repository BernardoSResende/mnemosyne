import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Odyssey } from './odyssey';

describe('Odyssey', () => {
  let component: Odyssey;
  let fixture: ComponentFixture<Odyssey>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Odyssey],
    }).compileComponents();

    fixture = TestBed.createComponent(Odyssey);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('wraps around in both directions', () => {
    const last = component.slides.length - 1;
    component.prev();
    expect(component.index()).toBe(last);
    component.next();
    expect(component.index()).toBe(0);
  });

  it('moves photo and card together', () => {
    component.goTo(2);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.photo-track')?.getAttribute('style')).toContain('translateX(-200%)');
    expect(el.querySelector('.card.is-active .card-title')?.textContent).toBe(
      component.slides[2].title,
    );
  });

  it('renders one stripe per clip path', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.stripe').length).toBe(component.stripes.length);
    expect(el.querySelectorAll('clipPath').length).toBe(component.stripes.length);
  });
});
