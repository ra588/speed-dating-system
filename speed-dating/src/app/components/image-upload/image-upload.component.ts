import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ImageService } from '../../service/Image/image.service';

/**
 * Uploads a image to aws and gets the url back
 * @author anton byström
 */

// local class for sending image
class ImageSnippet {
  constructor(public src: string, public file: File) {}
}

@Component({
  selector: 'app-image-upload',
  templateUrl: './image-upload.component.html',
  styleUrls: ['./image-upload.component.css']
})
export class ImageUploadComponent implements OnInit {
  @Output() imgUrl: EventEmitter<any> = new EventEmitter(); // outputs url for image

  image: ImageSnippet | null = null; // upload image

  constructor(private imageService: ImageService) { }

  ngOnInit(): void {
  }

  // on selected file uploads it and returns the url
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    const reader = new FileReader();

    reader.addEventListener('load', (event: any) => {
      this.image = new ImageSnippet(event.target.result, file)

      this.imageService.uploadImage(this.image.file).subscribe(
        (res) => {
          this.imgUrl = res.imageUrl; // return of url
        },
        (err) => {
          console.log({errors: [{title: "error in image service", details: err.message}]})
        }
      )
    })

    reader.readAsDataURL(file);
  }

}
