import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface UserProfile {
  name: string;
  email: string;
  age: number;
  location: string;
  bio: string;
}
@Component({
  selector: 'app-userprofile',
  imports: [CommonModule],
  templateUrl: './userprofile.component.html',
  styleUrl: './userprofile.component.css'
})
export class UserprofileComponent {
  user: UserProfile = {
    name: 'Jonald',
    email: '20171948@s.ubaguio.edu',
    age: 25,
    location: 'Philippines',
    bio: 'Aspiring Angular developer'
  };
}
