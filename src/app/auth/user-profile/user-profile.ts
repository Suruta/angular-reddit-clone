import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PostTile } from '../../shared/post-tile/post-tile';
import { Post } from '../../shared/post';
import { CommentService } from '../../comment/comment-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  selector: 'app-user-profile',
  imports: [RouterLink, PostTile],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserProfile {
  private readonly postService = inject(Post);
  private readonly commentService = inject(CommentService);

  // readonly name = inject(ActivatedRoute).snapshot.paramMap.get('name') ?? '');
  readonly name = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map(p => p.get('name') ?? '')),
    { requireSync: true }
  );

  readonly posts = rxResource({
    params: () => this.name(),
    stream: ({ params }) => this.postService.getPostsByUser(params),
    defaultValue: [],
  }).value;

  readonly comments = rxResource({
    params: () => this.name(),
    stream: ({ params }) => this.commentService.getCommentsByUser(params),
    defaultValue: [],
  }).value;
}
