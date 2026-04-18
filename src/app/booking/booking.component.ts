import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';

import { ApiService } from '../api.service';
import { ConfirmDialogComponent } from '../shared/confirm-dialog/confirm-dialog.component';

import { FullCalendarModule } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { isPlatformBrowser } from '@angular/common';
import { Inject, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
    FullCalendarModule
  ],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css'
})
export class BookingComponent {

  doctors: any[] = [];
  patients: any[] = [];
  isBrowser = false;

  calendarOptions: any;
  events: any[] = [];

  patientId: number | null = null;
  doctorId: number | null = null;
  selectedAppointmentId: number | null = null;

  startTime: string = '';
  endTime: string = '';

  constructor(
    private api: ApiService,
    private dialog: MatDialog,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    this.loadDoctors();
    this.loadPatients();
  
    if (this.isBrowser) {
      this.initCalendar(); // only browser
    }
  }
  // ======================
  // LOAD DATA
  // ======================

  loadDoctors() {
    this.api.getDoctors().subscribe({
      next: (res: any) => this.doctors = res
    });
  }

  loadPatients() {
    this.api.getPatients().subscribe({
      next: (res: any) => this.patients = res
    });
  }

  loadAppointments() {
    if (!this.doctorId || !this.isBrowser) return;
  
    this.api.getAppointmentsByDoctor(this.doctorId).subscribe((res: any) => {
  
      this.events = res.map((a: any) => ({
        
          id: a.id,
          title: a.status === 'CANCELLED' ? 'Cancelled' : 'Booked',
          start: a.startTime,
          end: a.endTime,
          color: a.status === 'CANCELLED' ? 'gray' : 'red'
      }));
  
      this.initCalendar();
    });
  }

  // ======================
  // CALENDAR
  // ======================

  initCalendar() {
    this.calendarOptions = {
      plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
      initialView: 'timeGridWeek',

      selectable: true,
      selectMirror: true,

      events: this.events,

      // select time (drag)
      select: (info: any) => {
        this.startTime = info.startStr;
        this.endTime = info.endStr;
      },

      // cancel appointment
      eventClick: (info: any) => {

        if (info.event.title === 'Cancelled') return;
        this.selectedAppointmentId = info.event.id;
      
        // highlight selected
        this.events = this.events.map(e => ({
          ...e,
          borderColor: e.id === info.event.id ? 'blue' : 'red'
        }));
      
        this.initCalendar();
      }
    };
  }

  onDoctorChange() {
    this.loadAppointments();
  }

  // ======================
  // BOOK
  // ======================

  book() {
    if (!this.patientId || !this.doctorId || !this.startTime || !this.endTime) {
      alert("Please fill all fields");
      return;
    }

    const payload = {
      patientId: this.patientId,
      doctorId: this.doctorId,
      startTime: new Date(this.startTime).toISOString(),
      endTime: new Date(this.endTime).toISOString()
    };

    this.api.bookAppointment(payload).subscribe({
      next: () => {
        alert("Booked successfully");
        this.selectedAppointmentId = null;
        this.loadAppointments();
      },
      error: () => alert("Booking failed")
    });
  }
  cancelSelected() {
    if (!this.selectedAppointmentId) return;
  
    this.api.cancelAppointment(this.selectedAppointmentId).subscribe({
      next: () => {
        alert("Appointment cancelled");
  
        this.selectedAppointmentId = null; // reset
        this.loadAppointments(); // refresh calendar
      },
      error: () => alert("Cancel failed")
    });
  }
}