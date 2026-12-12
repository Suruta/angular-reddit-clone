import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Subreddit } from '../subreddit';
import { SubredditReqPayload } from '../subreddit-req';

@Component({
  selector: 'app-create-subreddit',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './create-subreddit.html',
  styleUrl: './create-subreddit.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateSubreddit {
  private readonly router = inject(Router);
  private readonly subredditService = inject(Subreddit);

  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal('');

  protected readonly form = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: Validators.required }),
    description: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });

  protected createSubreddit(): void {
    if (this.form.invalid) return;

    const { title, description } = this.form.getRawValue();
    const subreddit: SubredditReqPayload = { name: title, description };

    this.submitting.set(true);
    this.errorMessage.set('');

    this.subredditService.createSubreddit(subreddit).subscribe({
      next: () => this.router.navigateByUrl('/list-subreddits'),
      error: (err) => {
        this.submitting.set(false);
        this.errorMessage.set(err.error?.message ?? 'Could not create subreddit');
      },
    });
  }
}
