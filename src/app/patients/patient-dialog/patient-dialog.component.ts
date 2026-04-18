import { Component } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ApiService } from '../../api.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';

@Component({
  selector: 'app-patient-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule,MatInputModule,
    MatButtonModule,MatDatepickerModule,
    MatNativeDateModule],
  templateUrl: './patient-dialog.component.html',
  styleUrl: './patient-dialog.component.css'
})
export class PatientDialogComponent {

  name = '';
  email = '';
  dob = '';

  constructor(
    private api: ApiService,
    private dialogRef: MatDialogRef<PatientDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit() {
    if (this.data) {
      this.name = this.data.name;
      this.email = this.data.email;
      this.dob = this.data.dob;
    }
  }

  save() {

    if (!this.name || !this.email || !this.dob) {
      alert("Fill all fields");
      return;
    }
  
    const payload = {
      name: this.name,
      email: this.email,
      dob: this.dob
    };
  
    if (this.data && this.data.id) {
      // 🔥 UPDATE MODE
      this.api.updatePatient(this.data.id, payload).subscribe({
        next: () => {
          alert("Patient updated!");
          this.dialogRef.close(true);
        },
        error: (err) => {
          console.error(err);
          alert("Update failed");
        }
      });
  
    } else {
      // 🔥 CREATE MODE
      this.api.createPatient(payload).subscribe({
        next: () => {
          alert("Patient created!");
          this.dialogRef.close(true);
        },
        error: (err) => {
          console.error(err);
          alert("Create failed");
        }
      });
    }
  }

  close() {
    this.dialogRef.close(false);
  }

}
