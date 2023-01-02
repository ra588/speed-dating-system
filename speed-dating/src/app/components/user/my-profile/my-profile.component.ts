import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Connection } from 'src/app/service/_connections/connection';
import { Profile } from 'src/app/Interfaces/Profile';

@Component({
  selector: 'app-myprofile',
  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.css'],
})
export class MyProfileComponent implements OnInit {
  profile: Profile | null = null; // profile
  intrests: Array<string> = [] // curent instrests

  
  ifCrop: boolean = false; // if croping is active
  edit: boolean = false; // if page is active

  // all available intrests
  allIntrests: Array<string> = ['hiking', "movies", "sports", "travel", "food", "gaming", "animals", "liquor", "training"];

  constructor(
    private connection: Connection,
    private route: ActivatedRoute,) {}

  ngOnInit(): void {
    /**
     * by adding "/<userName>/<password>" to the route the
     * user will be able to see and edit theire profile
     */
    const param = this.route.snapshot.paramMap;
    const userName = param.get("userName");
    const password = param.get("password");
    if (userName !== null && password !== null) {
      this.connection
      .loginProfile(userName, { password: password })
      .subscribe((res) => {
        this.profile = res;
        this.intrests = res.interests;
      });
    } else {
      console.log("error, no profile found, running default profile")
      this.connection
      .loginProfile('carl', { password: '123' })
      .subscribe((res) => {
        this.profile = res;
        this.intrests = res.interests;
      });
    }
  }

  /**
   * profile edit
   */
  editButton() {
    this.edit = this.edit === true? false: true;
  }

  /**
   * removes clicked intrests if user is editing profile
   * @param event clicked exsisting intress
   */
  chosenIntrests(event: any) {
    var interest = event.target.firstChild.data;
    const index = this.intrests.indexOf(interest, 0);
    if (this.edit) {
      if (index > -1) {
        this.intrests.splice(index, 1);
      }
    }
  }

  /**
   * stores selected intrest
   * @param intres intrest
   */
  onSelected(intres: string) {
    const index = this.intrests.indexOf(intres, 0)
    if (this.intrests.length < 3 && index === -1) {
      this.intrests.push(intres)
    } else {
      // alrt that intres is allready added
      console.log(intres)
    }
  }

  /**
   * stores boolean if ifCrop in image-upload is active
   * @param event croping
   */
  updateParent(event: boolean) {
    this.ifCrop = event;
  }

  /**
   * stores updated profile
   */
  saveProfile() {
    this.edit = false;
    if (this.profile && this.profile._id) {
      this.connection.putProfile(this.profile._id, this.profile).subscribe()
    }
  }

}
