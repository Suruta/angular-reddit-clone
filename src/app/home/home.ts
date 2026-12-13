import { Component, inject } from '@angular/core';
import { PostModel } from '../shared/post-model';
import { Post } from '../shared/post';
import { PostTile } from '../shared/post-tile/post-tile';
import { SideBar } from '../shared/side-bar/side-bar';
import { SubredditSideBar } from '../shared/subreddit-side-bar/subreddit-side-bar';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-home',
  imports: [PostTile, SideBar, SubredditSideBar],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private postService = inject(Post);

  protected readonly posts = rxResource({
    stream: () => this.postService.getPosts(),
    defaultValue: [],
  });
}
