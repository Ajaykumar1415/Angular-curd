import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

@Component({
  selector: 'app-curd-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './curd-form.html',
  styleUrl: './curd-form.scss',
})

export class CurdForm implements OnInit {
  
  @Input() user: User | null = null;
  @Output() save = new EventEmitter<User>();
  @Output() cancel = new EventEmitter<void>();

  userForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.userForm = this.fb.group({
      id:        [this.user?.id ?? 0],
      firstName: [this.user?.firstName ?? '', [Validators.required, Validators.minLength(2)]],
      lastName:  [this.user?.lastName  ?? '', [Validators.required, Validators.minLength(2)]],
      email:     [this.user?.email     ?? '', [Validators.required, Validators.email]],
    });
  }

  onSubmit(): void {

    if(this.userForm.valid) {

      this.save.emit(this.userForm.value as User);

   } else {

      this.userForm.markAllAsTouched();

    }
  }

  onCancel(): void {
    this.cancel.emit();
  }


}