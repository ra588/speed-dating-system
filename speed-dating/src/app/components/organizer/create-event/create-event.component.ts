import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Event } from "../../../Interfaces/Event"

@Component({
  selector: 'app-create-event',
  templateUrl: './create-event.component.html',
  styleUrls: ['./create-event.component.css']
})
export class CreateEventComponent implements OnInit {

  createEventForm: FormGroup | undefined;

  constructor(private formBuilder: FormBuilder) { }

  ngOnInit() {
    this.createEventForm = this.formBuilder.group({
      location: ['', Validators.required],
      date: ['', Validators.required]
    });
  }

  onSubmit() {
    // Create a new event object from the form values

    // Do something with the event object, such as saving it to a database
  }
}
