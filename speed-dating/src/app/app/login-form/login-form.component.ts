import { Component, OnInit, NgModule } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.css']
})

export class LoginFormComponent implements OnInit {

  constructor() { console.log("TEsT"); }

  // The number of seconds until the auto-login occurs
  autoLogoutTimeout = 10;
  info: string = "";

  loginForm = new FormGroup({
    username: new FormControl(''),
    password: new FormControl('')
  });

  ngOnInit(): void {
    // Set the auto-login timer
    setTimeout(() => this.autoLogout(), this.autoLogoutTimeout * 1000);
  }

  onSubmit(event: Event) {
    // Get the login form data from the loginForm FormGroup instance
    const formData = this.loginForm.value;
    const username = formData.username;
    const password = formData.password;
    
    alert("TEsT");
    // Perform the login using the username and password
    if(username == "test" && password == "test")
    {
      // If the login is successful, do something here
    }
    else
    {
      // If the login is unsuccessful, show an error message
      alert("Username or password is incorrect");
    }
  }

  autoLogout() {
    // Perform the auto-login using the saved user credentials
  }
}
