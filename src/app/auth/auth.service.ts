import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, throwError } from 'rxjs';
import { tap } from 'rxjs/operators'
import { User } from './user.model';

export interface AuthResponseData {
  idToken: string;
  email: string;
  refreshToken: string;
  expiresIn: string;
  localId: string;
  registered?: boolean;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}
  user = new BehaviorSubject<User>(null);

  signUp(email: string, password: string) {
    return this.http
      .post<AuthResponseData>(
        'https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyB5EoGo9IcQ4LFjUo7I70TEfHkw7d2cm9g',
        {
          email: email,
          password: password,
          returnSecureToken: true,
        }
      ).pipe(catchError(this.handleError), tap(resData=>{
        this.handleAuhtentication(resData.email, resData.localId, resData.idToken, +resData.expiresIn);
      }));
  }

  logIn(email: string, password: string) {
    return this.http.post<AuthResponseData>(
      'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyB5EoGo9IcQ4LFjUo7I70TEfHkw7d2cm9g',
      {
        email: email,
        password: password,
        returnSecureToken: true,
      }
    ).pipe(catchError(this.handleError), tap(resData=>{
        this.handleAuhtentication(resData.email, resData.localId, resData.idToken, +resData.expiresIn);
      }));;
  }

  private handleAuhtentication(email: string, localId: string, idToken: string, expiresIn: number) {
    const expirationDate = new Date(new Date().getTime() + +expiresIn * 1000);
    const user = new User(email, localId, idToken, expirationDate);
    this.user.next(user);
  }

  private handleError(errorRes: HttpErrorResponse) {
    let error = 'An Unknown error occured!';
    if (!errorRes.error || !errorRes.error.error) {
      return throwError(error);
    }
    switch (errorRes.error.error.message) {
        case 'EMAIL_EXISTS':
            error = 'This email already exists';
            break;
        case 'EMAIL_NOT_FOUND':
            error = 'Email was not found';
            break;
        case 'INVALID_PASSWORD':
            error = "Password is incorrect"
    }
    return throwError(error);
  }
}
