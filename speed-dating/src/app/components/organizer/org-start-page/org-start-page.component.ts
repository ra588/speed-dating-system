import {Component, OnInit} from '@angular/core';
import {Profile} from "../../../Interfaces/Profile";
import {Connection} from "../../../service/_connections/connection";
import {Router} from "@angular/router";

@Component({
  selector: 'app-org-start-page',
  templateUrl: './org-start-page.component.html',
  styleUrls: ['./org-start-page.component.css']
})
export class OrgStartPageComponent implements OnInit {
  currentUser: string = "anton";
  profile?: Profile;

  constructor(private connection: Connection, private rotuer: Router) {
  }

  ngOnInit(): void {
    this.connection.getProfile(this.currentUser).subscribe((profile: Profile) => {
      this.profile = profile;
    });
  }

  onCreateEventClick() {
    console.log("Hej")
    this.rotuer.navigate(['/createEvent', this.profile!.userName])
  }
}
