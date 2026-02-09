import { Component } from '@angular/core';

@Component({
  selector: 'app-userprofile',
  imports: [],
  templateUrl: './userprofile.component.html',
  styleUrl: './userprofile.component.css'
})
export class UserprofileComponent {
}
interface UserProfile {
  name: string;
  email: string;
  age: number;
  location: string;
  bio: string;
}

export class ProfileComponent {
  user: UserProfile = {
    name: 'Jonald',
    email: '20171948@s.ubaguio.edu',
    age: 25,
    location: 'Philippines',
    bio: 'Aspiring Angular developer'
  };
}
