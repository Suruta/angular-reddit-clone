import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { VoteButton } from '../../shared/vote-button/vote-button';
import { SideBar } from '../../shared/side-bar/side-bar';
import { SubredditSideBar } from '../../shared/subreddit-side-bar/subreddit-side-bar';
import { Post } from '../../shared/post';
import { rxResource } from '@angular/core/rxjs-interop';
import { CommentService } from '../../comment/comment-service';
import { CommentReqPayload } from '../../comment/comment-req';

@Component({
  selector: 'app-view-post',
  imports: [ReactiveFormsModule, RouterLink, VoteButton, SideBar, SubredditSideBar],
  templateUrl: './view-post.html',
  styleUrl: './view-post.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ViewPost {
  private readonly postService = inject(Post);
  private readonly commentService = inject(CommentService);
  private readonly postId = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal('');

  protected readonly post = rxResource({
    stream: () => this.postService.getPost(this.postId),
  });

  protected readonly comments = rxResource({
    stream: () => this.commentService.getCommentsForPost(this.postId),
    defaultValue: []
  });

  protected readonly form = new FormGroup({
    text: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });

  protected postComment(): void {
    if (this.form.invalid) return;

    const payload: CommentReqPayload = { text: this.form.getRawValue().text, postId: this.postId};

    this.submitting.set(true);
    this.errorMessage.set('');

    this.commentService.postComment(payload).subscribe({
      next: () => {
        this.submitting.set(false);
        this.form.reset();
        this.comments.reload();
      },
      error: (err) => {
        this.submitting.set(false);
        this.errorMessage.set(err.error?.message ?? 'Could not post comment');
      }
    });
  }
}
















