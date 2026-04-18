import { Routes } from '@angular/router';
import { BookingComponent } from './booking/booking.component';
import { PatientListComponent } from './patients/patient-list/patient-list.component';
import { DoctorListComponent } from './doctors/doctor-list/doctor-list.component';

export const routes: Routes = [
{ path: '', redirectTo: 'patients', pathMatch: 'full' },
  { path: 'patients', component: PatientListComponent },
  { path: 'doctors', component: DoctorListComponent },
  { path: 'appointments', component: BookingComponent }


];
