import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subreddit } from '../../subreddit/subreddit';
import { toSignal } from '@angular/core/rxjs-interop';
import { SubredditResPayload } from '../../subreddit/subreddit-res';

const MAX_VISIBLE = 3;

@Component({
  selector: 'app-subreddit-side-bar',
  imports: [RouterLink],
  templateUrl: './subreddit-side-bar.html',
  styleUrl: './subreddit-side-bar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubredditSideBar {
  private readonly subredditService = inject(Subreddit);

  private readonly all = toSignal(this.subredditService.getSubreddits(), {
    initialValue: [] as SubredditResPayload[]
  });

  private readonly subreddits = computed(() => this.all().splice(0, MAX_VISIBLE));
  private readonly displayViewAll = computed(() => this.all().length > MAX_VISIBLE);
}
