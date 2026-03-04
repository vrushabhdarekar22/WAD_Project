import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  register(user:any){
    localStorage.setItem("user", JSON.stringify(user));
  }

  login(user:any){

    const storedUser = JSON.parse(localStorage.getItem("user") || '{}');

    if(storedUser.email === user.email &&
       storedUser.password === user.password){
       return true;
    }

    return false;
  }

  getUser(){
    return JSON.parse(localStorage.getItem("user") || '{}');
  }

}