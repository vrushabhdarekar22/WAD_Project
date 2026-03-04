import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {

  user:any = {};

  constructor(private userService:UserService,
              private router:Router){}

  ngOnInit(){
    this.user = this.userService.getUser();
  }

  logout(){
    localStorage.removeItem("user");
    alert("Logged out");
    this.router.navigate(['/login']);
  }

}