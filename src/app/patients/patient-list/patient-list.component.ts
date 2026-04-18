import { Component, OnInit } from '@angular/core';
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
import { PatientDialogComponent } from '../patient-dialog/patient-dialog.component';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatTableModule,
    MatCardModule],
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.css'
})
export class PatientListComponent implements OnInit {
  
  patients: any[] = [];
  searchText: string = '';
filteredPatients: any[] = [];

  constructor(private api: ApiService, private dialog: MatDialog) {}

  ngOnInit() {
    this.loadPatients();
  }

  loadPatients() {
    this.api.getPatients().subscribe({
      next: (data: any) => {
        this.patients = data;
        this.filteredPatients = data; // important
      },
      error: (err) => console.error(err)
    });
  }

  applyFilter() {
    const value = this.searchText.toLowerCase();
  
    this.filteredPatients = this.patients.filter(p =>
      p.name.toLowerCase().includes(value) ||
      p.email.toLowerCase().includes(value)
    );
  }

  deletePatient(id: number) {
    this.api.deletePatient(id).subscribe({
      next: () => this.loadPatients(),
      error: (err) => console.error(err)
    });
  }

  openAddDialog() {
    const dialogRef = this.dialog.open(PatientDialogComponent, {
      width: '420px',
      maxWidth: '90vw',
      disableClose: false,
      panelClass: 'patient-dialog'
    });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadPatients(); // refresh table
      }
    });
  }

  openEditDialog(doctor: any) {
    const dialogRef = this.dialog.open(PatientDialogComponent, {
      width: '420px',
      data: doctor // 👈 pass existing data
    });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadPatients(); // refresh list after edit
      }
    });
  }

}
