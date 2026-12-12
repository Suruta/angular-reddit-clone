import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Post } from '../../shared/post';
import { Subreddit } from '../../subreddit/subreddit';
import { rxResource } from '@angular/core/rxjs-interop';
import { CreatePostPayload } from './create-post-payload';

@Component({
  selector: 'app-create-post',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './create-post.html',
  styleUrl: './create-post.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreatePost {
  private readonly router = inject(Router);
  private readonly postService = inject(Post);
  private readonly subredditService = inject(Subreddit);

  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal('');

  protected readonly subreddits = rxResource({
    stream: () => this.subredditService.getSubreddits(),
    defaultValue: [],
  }).value;

  protected readonly form = new FormGroup({
    postName: new FormControl('', { nonNullable: true, validators: Validators.required }),
    url: new FormControl('', { nonNullable: true, validators: Validators.required }),
    description: new FormControl('', { nonNullable: true, validators: Validators.required }),
    subredditName: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });

  protected createPost(): void {
    if (this.form.invalid) return;

    const payload: CreatePostPayload = this.form.getRawValue();

    this.submitting.set(true);
    this.errorMessage.set('');

    this.postService.createPost(payload).subscribe({
      next: () => this.router.navigateByUrl('/'),
      error: (err) => {
        this.submitting.set(false);
        this.errorMessage.set(err.error?.message ?? 'Could not create post');
      }
    });
  }
}
