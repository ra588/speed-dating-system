import { Component, OnInit } from '@angular/core';
import { ImageService } from '../../service/image.service';

class ImageSnippet {
  constructor(public src: string, public file: File) {}
}

@Component({
  selector: 'app-image-upload',
  templateUrl: './image-upload.component.html',
  styleUrls: ['./image-upload.component.css']
})
export class ImageUploadComponent implements OnInit {
  image: ImageSnippet | null = null;
  
  constructor(private imageService: ImageService) { }

  ngOnInit(): void {
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    const reader = new FileReader();

    reader.addEventListener('load', (event: any) => {
      this.image = new ImageSnippet(event.target.result, file)

      this.imageService.uploadImage(this.image.file).subscribe(
        (res) => {
          console.log(res.imageUrl);
        },
        (err) => {
          console.log({errors: [{title: "error in image service", details: err.message}]})
        }
      )
    })

    reader.readAsDataURL(file);
  }

  onSave() {
    console.log(this.image)
  }

}
