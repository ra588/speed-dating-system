import { Observable } from 'rxjs';
import { Profile } from '../User/User';
import { HttpClient } from '@angular/common/http';
import { Meeting } from '../Meeting';
import { DateResult } from '../DateResult';

const API_URL = "http://localhost:3000";

export class Connection {
  constructor(private http: HttpClient) { }

  /**
   * Used to get a singel profile
   */
  getProfile(user: string): Observable<Profile> {
    return this.http.get<Profile>(API_URL + 'profile/' + user, { responseType: 'json' });
  }

  /**
   * used to get all profiles
   */
  getProfiles(): Observable<Array<Profile>> {
    return this.http.get<Array<Profile>>(API_URL + 'profile/', { responseType: 'json' });
  }

  /**
   * used to add a new user
   */
  postProfile(newProfile: Profile): Observable<Profile> {
    return this.http.post<Profile>(API_URL + 'profile/', { body: newProfile });
  }

  /**
   * Used to update an existing user
   */
  putProfile(id: string, updateProfile: Profile): Observable<Profile> {
    return this.http.post<Profile>(API_URL + 'profile/' + id, { body: updateProfile });
  }

  /**
   * Used to delete a profile
   */
  deletProfile(id: string): Observable<Profile> {
    return this.http.delete<Profile>(API_URL + 'profile/' + id);
  }

  /**
   * Used to get a singel event
   */
  getEvent(user: string): Observable<Event> {
    return this.http.get<Event>(API_URL + 'event/' + user, { responseType: 'json' });
  }

  /**
   * used to get all event
   */
  getEvents(): Observable<Array<Event>> {
    return this.http.get<Array<Event>>(API_URL + 'event/', { responseType: 'json' });
  }

  /**
   * used to add a new user
   */
  postEvent(newEvent: Event): Observable<Event> {
    return this.http.post<Event>(API_URL + 'event/', { body: newEvent });
  }

  /**
   * Used to update an existing user
   */
  putEvent(id: string, updateEvent: Event): Observable<Event> {
    return this.http.post<Event>(API_URL + 'event/' + id, { body: updateEvent });
  }

  /**
   * Used to delete a event
   */
  deletEvent(id: string): Observable<Event> {
    return this.http.delete<Event>(API_URL + 'event/' + id);
  }

  /**
   * Used to get a singel meeting
   */
  getMeeting(user: string): Observable<Meeting> {
    return this.http.get<Meeting>(API_URL + 'meeting/' + user, { responseType: 'json' });
  }

  /**
   * used to get all meetings
   */
  getMeetings(): Observable<Array<Meeting>> {
    return this.http.get<Array<Meeting>>(API_URL + 'meeting/', { responseType: 'json' });
  }

  /**
   * used to add a new user
   */
  postMeeting(newMeeting: Meeting): Observable<Meeting> {
    return this.http.post<Meeting>(API_URL + 'meeting/', { body: newMeeting });
  }

  /**
   * Used to update an existing user
   */
  putMeeting(id: string, updateMeeting: Meeting): Observable<Meeting> {
    return this.http.post<Meeting>(API_URL + 'meeting/' + id, { body: updateMeeting });
  }

  /**
   * Used to delete a meeting
   */
  deletMeeting(id: string): Observable<Meeting> {
    return this.http.delete<Meeting>(API_URL + 'meeting/' + id);
  }

  /**
   * Used to get a singel dateResult
   */
  getDateResult(user: string): Observable<DateResult> {
    return this.http.get<DateResult>(API_URL + 'dateResult/' + user, { responseType: 'json' });
  }

  /**
   * used to get all dateResults
   */
  getDateResults(): Observable<Array<DateResult>> {
    return this.http.get<Array<DateResult>>(API_URL + 'dateResult/', { responseType: 'json' });
  }

  /**
   * used to add a new user
   */
  postDateResult(newDateResult: DateResult): Observable<DateResult> {
    return this.http.post<DateResult>(API_URL + 'dateResult/', { body: newDateResult });
  }

  /**
   * Used to update an existing user
   */
  putDateResult(id: string, updateDateResult: DateResult): Observable<DateResult> {
    return this.http.post<DateResult>(API_URL + 'dateResult/' + id, { body: updateDateResult });
  }

  /**
   * Used to delete a dateResult
   */
  deletDateResult(id: string): Observable<DateResult> {
    return this.http.delete<DateResult>(API_URL + 'dateResult/' + id);
  }
}
