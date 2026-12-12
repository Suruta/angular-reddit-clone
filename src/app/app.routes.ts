import { Routes } from '@angular/router';
import { Signup } from './auth/signup/signup';
import { Login } from './auth/login/login';
import { Home } from './home/home';
import { CreatePost } from './post/create-post/create-post';
import { CreateSubreddit } from './subreddit/create-subreddit/create-subreddit';
import { authGuard } from './auth/auth-guard';
import { ListSubreddits } from './subreddit/list-subreddits/list-subreddits';
import { ViewPost } from './post/view-post/view-post';
import { UserProfile } from './auth/user-profile/user-profile';

export const routes: Routes = [
	{ path: '', component: Home },
	{ path: 'sign-up', component: Signup },
	{ path: 'login', component: Login },
	{ path: 'create-subreddit', component: CreateSubreddit, canActivate: [authGuard] },
	{ path: 'create-post', component: CreatePost, canActivate: [authGuard] },
	{ path: 'list-subreddits', component: ListSubreddits, canActivate: [] },
	{ path: 'view-post/:id', component: ViewPost },
	{ path: 'user-profile/:name', component: UserProfile, canActivate: [authGuard] },
];
