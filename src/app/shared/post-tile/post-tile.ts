import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Post } from '../post';
import { PostModel } from '../post-model';
import { faComments } from '@fortawesome/free-solid-svg-icons';
import { Router, RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { VoteButton } from '../vote-button/vote-button';

@Component({
  selector: 'app-post-tile',
  imports: [RouterLink, FaIconComponent, VoteButton],
  templateUrl: './post-tile.html',
  styleUrl: './post-tile.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PostTile {
  private readonly router = inject(Router);
  protected readonly faComments = faComments;

  readonly posts = input.required<PostModel[]>();

  constructor() {}

  goToPost(id: number): void {
    this.router.navigate(['/view-post', id]);
  }
}
