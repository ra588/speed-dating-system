import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.css']
})
export class LoginFormComponent implements OnInit {

  constructor() { }

  // The number of seconds until the auto-login occurs
  autoLoginTimeout = 10;

  loginForm = new FormGroup({
    username: new FormControl(''),
    password: new FormControl('')
  });

  ngOnInit(): void {
    // Set the auto-login timer
    setTimeout(() => this.autoLogin(), this.autoLoginTimeout * 1000);
  }

  login() {
    // Get the login form data from the loginForm FormGroup instance
    const formData = this.loginForm.value;
    const username = formData.username;
    const password = formData.password;

    // Perform the login using the username and password
  }

  autoLogin() {
    // Perform the auto-login using the saved user credentials
  }
}
