import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SubredditResPayload } from './subreddit-res';
import { SubredditReqPayload } from './subreddit-req';

const API_URL = 'http://localhost:8080/api/v1/subreddits/';


@Injectable({
  providedIn: 'root',
})
export class Subreddit {
  private readonly http = inject(HttpClient);

  getSubreddits(): Observable<Array<SubredditResPayload>> {
    return this.http.get<Array<SubredditResPayload>>(`${API_URL}`)
  }

  createSubreddit(subredditReqPayload: SubredditReqPayload): Observable<SubredditResPayload> {
    return this.http.post<SubredditResPayload>(`${API_URL}`, subredditReqPayload);
  }
}
