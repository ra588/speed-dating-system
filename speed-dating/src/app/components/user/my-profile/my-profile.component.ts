import { Component, OnInit } from '@angular/core';
import { Connection } from 'src/app/service/_connections/connection';
import { Profile } from 'src/app/Interfaces/Profile';

@Component({
  selector: 'app-myprofile',

  templateUrl: './my-profile.component.html',

  styleUrls: ['./my-profile.component.css'],
})
export class MyProfileComponent implements OnInit {
  profile: Profile | null = null;


  constructor(private connection: Connection) {}

  ngOnInit(): void {
    this.connection
      .loginProfile('anton', { password: '123' })
      .subscribe((res) => {this.profile = res});
  }
}
