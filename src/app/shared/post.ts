import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { readonly } from '@angular/forms/signals';
import { Observable } from 'rxjs';
import { PostModel } from './post-model';
import { CreatePostPayload } from '../post/create-post/create-post-payload';

const API_URL = 'http://localhost:8080/api/v1/posts';

@Injectable({
  providedIn: 'root',
})
export class Post {
  private readonly http = inject(HttpClient);

  getPosts(): Observable<Array<PostModel>> {
    return this.http.get<Array<PostModel>>(`${API_URL}`);
  }

  createPost(postPayload: CreatePostPayload): Observable<string> {
    return this.http.post(`${API_URL}`, postPayload, { responseType: 'text' });
  }

  getPost(postId: number): Observable<PostModel> {
    return this.http.get<PostModel>(`${API_URL}/${postId}`);
  }

  getPostsByUser(name: string): Observable<PostModel[]> {
    return this.http.get<PostModel[]>(`${API_URL}?username=${name}`);
  }
}
