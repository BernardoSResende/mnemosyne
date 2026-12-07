import { Component, DOCUMENT, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { coverForReturn } from '../chapter-return';
import { CHAPTERS } from '../chapters/chapters.data';

/** Router state handed to the menu so it reopens on the chapter selection. */
export interface ReturnFromChapterState {
  returnFrom: string;
}

@Component({
  selector: 'app-chapter-layout',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './chapter-layout.html',
  styleUrls: ['./chapter-layout.scss'],
})
export class ChapterLayout {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  goToMenu(): void {
    // /chapter/<id>: the id tells the menu which chapter to land on and reverse the dive into
    const [, chapterId] = this.router.url.split(/[/?#]/).filter(Boolean);
    const chapter = CHAPTERS.find((c) => c.id === chapterId);
    if (chapter) coverForReturn(this.document, chapter.primaryColor);

    const state: ReturnFromChapterState = { returnFrom: chapterId };
    this.router.navigate(['/'], { state });
  }
}
