import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-file-input',
  templateUrl: './file-input.component.html',
  styleUrls: ['./file-input.component.css']
})
export class FileInputComponent implements OnInit {

  image: string | ArrayBuffer | null = null;


  constructor() { }

  ngOnInit(): void {
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onloadend = e => this.image = reader.result;

    reader.readAsDataURL(file);
  }

  onSave() {
    console.log(this.image)
  }

}
