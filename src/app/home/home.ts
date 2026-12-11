import { Component, inject } from '@angular/core';
import { PostModel } from '../shared/post-model';
import { Post } from '../shared/post';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private postService = inject(Post);

  posts$: Array<PostModel> = [];

  constructor() {
    this.postService.getPosts().subscribe(post => {
      this.posts$ = post;
    });
  }
}
