import { HttpErrorResponse, HttpInterceptorFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { Router } from "@angular/router";
import { Auth } from "./auth";
import { catchError, switchMap, throwError } from "rxjs";


const PUBLIC_URLS = ['/auth/login', '/auth/signup', '/auth/refreshToken'];

const withToken = (req: HttpRequest<unknown>, token: string | null) => token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }): req;

export const authInterceptor: HttpInterceptorFn = (req, next) => {
	const auth = inject(Auth);
	const router = inject(Router);

	if (PUBLIC_URLS.some(url => req.url.includes(url))) {
		return next(req);
	}

	return next(withToken(req, auth.getToken())).pipe(
		catchError((error: unknown) => {
			const isUnauthorized = error instanceof HttpErrorResponse && error.status === 401;

			if (!isUnauthorized || !auth.hasRefreshToken()) {
				return throwError(() => error);
			}

			return auth.refreshToken().pipe(
				catchError(refreshError => {
					auth.logout();
					router.navigate(['/login']);
					return throwError(() => refreshError);
				}),
				switchMap(res => next(withToken(req, res.token))),
			);
		}),
	);
};