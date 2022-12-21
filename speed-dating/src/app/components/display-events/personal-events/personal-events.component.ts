import { Component, OnInit } from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {Connection} from "../../../service/_connections/connection";

@Component({
  selector: 'app-personal-events',
  templateUrl: './personal-events.component.html',
  styleUrls: ['./personal-events.component.css']
})
export class PersonalEventsComponent implements OnInit {

  constructor(private route: ActivatedRoute, private connection: Connection) { }

  ngOnInit(): void {
  }

}
