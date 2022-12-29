import { Component, OnInit } from '@angular/core';
import { Connection } from 'src/app/service/_connections/connection';

@Component({
  selector: 'app-myprofile',

  templateUrl: './my-profile.component.html',

  styleUrls: ['./my-profile.component.css'],
})
export class MyProfileComponent implements OnInit {
  // will be changed later, with the id of the logged in user

  userId: any = '63979368d5ee9c893288b3a6';
  name: String = '';
  username: String = '';
  userImage: String = '';
  constructor(private connection: Connection) {}

  ngOnInit(): void {
    this.connection
      .loginProfile('Rama2333', { password: '1234567' })
      .subscribe((res) => {
        // Showing Other things...

        this.name = res['name'];

        this.username = res['userName'];

        this.userImage = res['picture'];
      });
  }
}
