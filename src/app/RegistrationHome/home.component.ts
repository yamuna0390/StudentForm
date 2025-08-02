import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  student = {
    name: '',
    age: null,
    grade: '',
    section:'',
     aadhar: '',
     phone: '',
    admissiondate: '',
    address: ''
  };
  health = {
    height:null,
    weight:null,
    vision:'',
    immun:'',
    behavior:'',
    confidence:'',
    learning:'',
    emotional:''
  };
   subjects = [
    { name: 'English', score: 0 },
    { name: 'Hindi', score: 0 },
    { name: 'SST', score: 0 },
    { name: 'LS', score: 0 },
    { name: 'Maths', score: 0 },
    { name: 'Computer', score: 0 }
  ];
  months =[
    {name:'Jan',score:0},{name:'Feb',score:0},{name:'Mar',score:0},
    {name:'Apr',score:0},{name:'May',score:0},{name:'Jun',score:0},
    {name:'Jul',score:0},{name:'Aug',score:0},{name:'Sept',score:0},
    {name:'Oct',score:0},{name:'Nov',score:0},{name:'Dec',score:0}
  ];
   constructor(private router: Router) {}
     submitForm() {
    const studentData = {
      ...this.student,
      health:this.health,
      subjects: this.subjects,
      months : this.months
    };
    // Store data for display page (you can use a service or localStorage)
    localStorage.setItem('studentData', JSON.stringify(studentData));
    this.router.navigate(['/display']);
  }
  
}
