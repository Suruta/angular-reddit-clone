import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { VotePayload } from './vote-button/vote-payload';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Vote {
  private readonly http = inject(HttpClient);

  vote(votePayload: VotePayload): Observable<string> {
    return this.http.post('http://localhost:9003/api/v1/votes', votePayload, { responseType: 'text' });
  }
}
