import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SideBar } from '../../shared/side-bar/side-bar';
import { Subreddit } from '../subreddit';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-list-subreddits',
  imports: [RouterLink, SideBar],
  templateUrl: './list-subreddits.html',
  styleUrl: './list-subreddits.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListSubreddits {
  private readonly subredditService = inject(Subreddit);

  private readonly resource = rxResource({
    stream: () => this.subredditService.getSubreddits(),
  });

  protected readonly subreddits = this.resource.value;
  protected readonly loading = this.resource.isLoading;
  protected readonly error = this.resource.error;
}
