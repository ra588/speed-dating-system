import { Observable } from 'rxjs';
import { Profile } from '../User/User';
import { HttpClient } from '@angular/common/http';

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
    return this.http.get<Array<Profile>>(API_URL + 'profiles/', { responseType: 'json' });
  }

  /**
   * used to add a new user
   */
  postProfile(newProfile: Profile): Observable<Profile> {
    return this.http.post<Profile>(API_URL + 'profiles/', { body: newProfile });
  }

  /**
   * Used to update an existing user
   */
  putProfile(id: string, updateProfile: Profile): Observable<Profile> {
    return this.http.post<Profile>(API_URL + 'profiles/' + id, { body: updateProfile });
  }
}
