import { ChangeDetectionStrategy, Component, inject, input, linkedSignal } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { Vote } from '../vote';
import { Post } from '../post';
import { ToastrService } from 'ngx-toastr';
import { PostModel } from '../post-model';
import { faArrowUp, faArrowDown } from '@fortawesome/free-solid-svg-icons';
import { VoteType } from './vote-type';
import { VotePayload } from './vote-payload';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-vote-button',
  imports: [FaIconComponent],
  templateUrl: './vote-button.html',
  styleUrl: './vote-button.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VoteButton {
  private readonly voteService = inject(Vote);
  private readonly postService = inject(Post);
  private readonly toastr = inject(ToastrService);

  readonly post = input.required<PostModel>();

  protected readonly current = linkedSignal(() => this.post());

  protected readonly faArrowDown = faArrowDown;
  protected readonly faArrowUp = faArrowUp;

  protected upvote(): void {
    this.vote(VoteType.UPVOTE);
  }

  protected downvote(): void {
    this.vote(VoteType.DOWNVOTE);
  }

  private vote(voteType: VoteType): void {
    const payload: VotePayload = { voteType, postId: this.current().postId};

    this.voteService
      .vote(payload)
      .pipe(switchMap(() => this.postService.getPost(payload.postId)))
      .subscribe({
        next: (post) => this.current.set(post),
        error: (err) => this.toastr.error(err.error?.message ?? 'Could not register vote')
      });
  }
}
