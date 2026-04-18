import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const API = 'http://localhost:8080';

export interface Doctor {
  id: number;
  name: string;
  specialization: string;
}

export interface Patient {
  id: number;
  name: string;
}

export interface AppointmentRequest {
  patientId: number;
  doctorId: number;
  startTime: string;
  endTime: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http: HttpClient) { }


  //  Get doctors
  getDoctors(): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(`${API}/doctors`);
  }

  createDoctor(data: any) {
    return this.http.post(`${API}/doctors`, data);
  }
  updateDoctor(id: number, data: any) {
    return this.http.put(`${API}/doctors/${id}`, data);
  }

  deleteDoctor(id: number) {
    return this.http.delete(`${API}/doctors/${id}`);
  }

  //  Book appointment
  bookAppointment(data: AppointmentRequest): Observable<any> {
    return this.http.post(`${API}/appointments`, data);
  }

  // Get patients
  getPatients() {
    return this.http.get(`${API}/patients`);
  }
  
  createPatient(data: any) {
    return this.http.post(`${API}/patients`, data);
  }

  updatePatient(id: number, data: any) {
    return this.http.put(`${API}/patients/update/${id}`, data);
  }
  
  
  deletePatient(id: number) {
    return this.http.delete(`${API}/patients/${id}`);
  }
  
  getPatientById(id: number) {
    return this.http.get(`${API}/patients/${id}`);
  }

  getAppointmentsByDoctor(id: number) {
    return this.http.get(`${API}/appointments/doctor/${id}`);
  }

  cancelAppointment(id: number) {
    return this.http.put(`${API}/appointments/${id}/cancel`, {});
  }
}
