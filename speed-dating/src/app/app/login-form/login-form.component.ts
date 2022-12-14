import { Component, OnInit, } from '@angular/core';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.css']
})

export class LoginFormComponent implements OnInit {

  constructor() { }

  // The number of seconds until the auto-login occurs
  autoLogoutTimeout = 1;
  info: string = "";

    username: string = "";
    password: string = "";
    
  

  ngOnInit(): void {
    // Set the auto-login timer
    
  }

  onSubmit() {
    // Get the login form data from the loginForm FormGroup instance
    
    
    // Perform the login using the username and password
    if(this.username == "test" && this.password == "test")
    {
      // If the login is successful, do something here
      setTimeout(() => this.autoLogout(), this.autoLogoutTimeout * 1000);
    }
    else
    {
      // If the login is unsuccessful, show an error message
      alert("Username or password is incorrect");
    }
  }

  autoLogout() {
    // Perform the auto-login using the saved user credentials
    alert("LOGGED OUT!")
  }
}
