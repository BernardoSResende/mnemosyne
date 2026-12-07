import { Component, DOCUMENT, OnDestroy, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { coverForReturn } from '../chapter-return';
import { CHAPTERS } from '../chapters/chapters.data';
import { resetPageColor, setPageColor } from '../page-color';
import { SocialLinks } from '../social-links/social-links';

/** Router state handed to the menu so it reopens on the chapter selection. */
export interface ReturnFromChapterState {
  returnFrom: string;
}

@Component({
  selector: 'app-chapter-layout',
  standalone: true,
  imports: [RouterOutlet, SocialLinks],
  templateUrl: './chapter-layout.html',
  styleUrls: ['./chapter-layout.scss'],
})
export class ChapterLayout implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);

  ngOnInit(): void {
    // the strip under the phone's status bar takes the chapter's colour
    const chapterId = this.route.snapshot.firstChild?.routeConfig?.path;
    const chapter = CHAPTERS.find((c) => c.id === chapterId);
    if (chapter) setPageColor(this.document, chapter.primaryColor);
  }

  ngOnDestroy(): void {
    resetPageColor(this.document);
  }

  goToMenu(): void {
    // /chapter/<id>: the id tells the menu which chapter to land on and reverse the dive into
    const [, chapterId] = this.router.url.split(/[/?#]/).filter(Boolean);
    const chapter = CHAPTERS.find((c) => c.id === chapterId);
    if (chapter) coverForReturn(this.document, chapter.primaryColor);

    const state: ReturnFromChapterState = { returnFrom: chapterId };
    this.router.navigate(['/'], { state });
  }
}
