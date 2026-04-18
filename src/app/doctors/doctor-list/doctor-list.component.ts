import { Component } from '@angular/core';
import { DoctorDialogComponent } from '../doctor-dialog/doctor-dialog.component';
import { ApiService } from '../../api.service';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-doctor-list',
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
  templateUrl: './doctor-list.component.html',
  styleUrl: './doctor-list.component.css'
})
export class DoctorListComponent {

  doctors: any[] = [];
  searchText: string = '';
  filteredDoctors: any[] = [];

  constructor(private api: ApiService, private dialog: MatDialog) {}

  ngOnInit() {
    this.loadDoctors();
  }

  
  loadDoctors() {
    this.api.getDoctors().subscribe({
      next: (data: any) => {
        this.doctors = data;
        this.filteredDoctors = data;
      },
      error: (err) => console.error(err)
    });
  }

  applyFilter() {
    const value = this.searchText.toLowerCase();
  
    this.filteredDoctors = this.doctors.filter(d =>
      d.name.toLowerCase().includes(value) ||
      d.specialization.toLowerCase().includes(value)
    );
  }

  deleteDoctor(id: number) {
    this.api.deleteDoctor(id).subscribe({
      next: () => this.loadDoctors()
    });
  }

  openAddDialog() {
    const dialogRef = this.dialog.open(DoctorDialogComponent, {
      width: '420px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadDoctors();
    });
  }

  openEditDialog(doctor: any) {
    const dialogRef = this.dialog.open(DoctorDialogComponent, {
      width: '420px',
      data: doctor //  pass existing data
    });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadDoctors(); // refresh list after edit
      }
    });
  }

  // openEditDialog(doctor: any) {
  //   console.log("EDIT DATA:", doctor); // 👈 DEBUG
  
  //   const dialogRef = this.dialog.open(DoctorDialogComponent, {
  //     width: '420px',
  //     data: doctor // ✅ MUST EXIST
  //   });
  
  //   dialogRef.afterClosed().subscribe(result => {
  //     if (result) this.loadDoctors();
  //   });
  // }
}
