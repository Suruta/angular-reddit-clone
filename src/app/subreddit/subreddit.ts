import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SubredditResPayload } from './subreddit-res';
import { SubredditReqPayload } from './subreddit-req';

const API_URL = 'http://localhost:9002/api/v1/subreddits';


@Injectable({
  providedIn: 'root',
})
export class Subreddit {
  private readonly http = inject(HttpClient);

  getSubreddits(): Observable<Array<SubredditResPayload>> {
    return this.http.get<Array<SubredditResPayload>>(`${API_URL}`)
  }

  createSubreddit(subredditReqPayload: SubredditReqPayload): Observable<string> {
    return this.http.post(`${API_URL}`, subredditReqPayload, { responseType: 'text' });
  }
}
