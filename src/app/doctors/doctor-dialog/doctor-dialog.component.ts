import { Component } from '@angular/core';
import { ApiService } from '../../api.service';
import { MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';

@Component({
  selector: 'app-doctor-dialog',
  standalone: true,
  imports: [CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatTableModule,
    MatDialogModule,
    MatCardModule],
  templateUrl: './doctor-dialog.component.html',
  styleUrl: './doctor-dialog.component.css'
})
export class DoctorDialogComponent {

  name = '';
  specialization = '';
  experienceLevel = '';
  email = '';

  constructor(
    private api: ApiService,
    private dialogRef: MatDialogRef<DoctorDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit() {
    if (this.data) {
      this.name = this.data.name;
      this.email = this.data.email;
      this.specialization = this.data.specialization;
      this.experienceLevel = this.data.experienceLevel;
    }
  }
  

  save() {

    const payload = {
      name: this.name,
      email:this.email,
      specialization: this.specialization,
      level: this.experienceLevel
    };
  
    if (this.data) {
      // 🔥 UPDATE
      this.api.updateDoctor(this.data.id, payload).subscribe({
        next: () => this.dialogRef.close(true)
      });
    } else {
      // 🔥 CREATE
      this.api.createDoctor(payload).subscribe({
        next: () => this.dialogRef.close(true)
      });
    }
  }

  close() {
    this.dialogRef.close(false);
  }
}
