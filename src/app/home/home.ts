import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurdForm, User } from './curd-form/curd-form';

@Component({
  selector: 'app-home',
  imports: [CommonModule, CurdForm],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  
  users: User[] = [];
  showForm = false;
  selectedUser: User | null = null;

  ngOnInit(): void {
    this.loadFromStorage();
    console.log(this.users,'users');
  }

  loadFromStorage(): void {
    const data = localStorage.getItem('users');
    this.users = data ? JSON.parse(data) : [];
  }

  saveToStorage(): void {
    localStorage.setItem('users', JSON.stringify(this.users));
  }

  openAddForm(): void {
    this.selectedUser = null;
    this.showForm = true;
  }

  openEditForm(user: User): void {
    this.selectedUser = { ...user };
    this.showForm = true;
  }

  handleSave(user: User): void {
    if (user.id) {
      const index = this.users.findIndex(u => u.id === user.id);
      if (index !== -1) this.users[index] = user;
    } else {
      user.id = Date.now();
      this.users.push(user);
    }
    this.saveToStorage();
    this.showForm = false;
  }

  handleDelete(id: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.users = this.users.filter(u => u.id !== id);
      this.saveToStorage();
    }
  }

  handleCancel(): void {
    this.showForm = false;
  }
}