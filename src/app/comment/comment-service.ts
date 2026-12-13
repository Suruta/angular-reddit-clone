import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CommentReqPayload } from './comment-req';
import { CommentResPayload } from './comment-res';

const API_URL = 'http://localhost:9002/api/v1/comments';

@Injectable({
  providedIn: 'root',
})
export class CommentService {
  private readonly http = inject(HttpClient);

  postComment(commentReqPayload: CommentReqPayload): Observable<string> {
    return this.http.post(`${API_URL}`, commentReqPayload, { responseType: 'text' });
  }

  getCommentsForPost(postId: number): Observable<CommentResPayload[]> {
    return this.http.get<CommentResPayload[]>(`${API_URL}?postId=` + postId);
  }

  getCommentsByUser(name: string) {
    return this.http.get<CommentResPayload[]>(`${API_URL}?username=` + name);
  }
}
