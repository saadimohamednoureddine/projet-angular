import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = "";
  password = "";

  constructor(private http: HttpClient) {}

  login() {
    this.http.post("http://localhost:3000/login", {
      email: this.email,
      password: this.password
    }).subscribe(res => console.log(res));
  }
}
