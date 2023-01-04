import { Component, OnInit } from '@angular/core';
import { Connection } from 'src/app/service/_connections/connection';
import { Profile } from 'src/app/Interfaces/Profile';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor(
    private connection: Connection
  ) { }

  profile: Profile | null = null;
  info: string = "";

    username: string = "";
    password: string = "";

    private userNameDB: string = "";
    private passwordDB: string = "";
    private organizer: boolean = false;

  ngOnInit(): void {
    
  }

  onSubmit() {
    // Get the login form data from the loginForm FormGroup instance
    
    this.loadFromDB();
    
    // Perform the login using the username and password
    if(this.username == this.profile?.userName)
    {
      // If the login is successful, redirect to the right site
      this.loadFromDB();
      
      if(this.organizer)
      {
        window.location.href = 'https://www.google.com/';
      }
      else
      {
        window.location.href = 'https://www.bing.com/';
      }
    }
    else
    {
      // If the login is unsuccessful, show an error message
      alert("Username or password is incorrect");
    }
  }

  loadFromDB()
  {
    this.connection
      .loginProfile(this.username, {password :this.password})
      .subscribe((res) => {
        this.profile = res;
      })

  }
}
