import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(private userService:UserService,
              private router:Router){}

  login(data:any){

    const result = this.userService.login(data);

    if(result){
      alert("Login Successful");
      this.router.navigate(['/profile']);
    }
    else{
      alert("Invalid Credentials");
    }

  }

}