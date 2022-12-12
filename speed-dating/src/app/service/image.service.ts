import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * Uploads a image to aws and gets the url back
 * @author anton byström
 */

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  private localUrl = 'http://localhost:3000'

  constructor(private http: HttpClient) { }

  public uploadImage(image: File): Observable<any> {
    const formData = new FormData();

    formData.append('image', image);

    const url = `${this.localUrl}/api/image-upload`;
    return this.http.post(url, formData);
  }
}
