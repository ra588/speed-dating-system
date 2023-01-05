import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Connection } from 'src/app/service/_connections/connection';
import { Profile } from 'src/app/Interfaces/Profile';

@Component({
  selector: 'app-event-page',
  templateUrl: './event-page.component.html',
  styleUrls: ['./event-page.component.css']
})
export class EventPageComponent {
  @Input() profile: Profile | undefined

  constructor(
    private connection: Connection,
    private route: ActivatedRoute,) {}

  ngOnInit(): void {
    this.getProfile();
  }

  /**
   * fetches profile from database
   */
  getProfile() {
    /**
     * by adding "/<userName>" to the route the
     * user will be able to see and edit theire profile
     */
    if (this.profile === undefined) {
      const param = this.route.snapshot.paramMap;
      const userName = param.get("userName");
      if (userName !== null) {
        this.connection
        .getProfile(userName)
        .subscribe((res) => {
          this.profile = res;
        });
      } else {
        console.log("error, no profile found, running default profile")
        this.connection
        .getProfile('carl')
        .subscribe((res) => {
          this.profile = res;
        });
      }
    }
  }
}
