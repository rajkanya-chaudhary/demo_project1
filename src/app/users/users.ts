import { Component, OnInit } from '@angular/core';
import { User1 } from '../user1';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../user.model';

@Component({
  selector: 'app-users',
  imports: [CommonModule,FormsModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {
  users: User[] = [];
  userModel: User = { name: '', email: '', role: '' };
  editMode: boolean = false;

  constructor(private userService: User1) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe((data: User[]) => this.users = data);
  }

  addUser() {
    this.userService.addUser(this.userModel).subscribe(() => {
      this.userModel = { name: '', email: '', role: '' };
      this.loadUsers();
    });
  }

  editUser(user: User) {
    this.userModel = { ...user };
    this.editMode = true;
  }

  updateUser() {
    this.userService.updateUser(this.userModel).subscribe(() => {
      this.userModel = { name: '', email: '', role: '' };
      this.editMode = false;
      this.loadUsers();
    });
  }

  deleteUser(id: number) {
    if(confirm('Are you sure?')) {
      this.userService.deleteUser(id).subscribe(() => this.loadUsers());
    }
  }


}
