import {Component, OnInit, AfterViewInit, ViewChild, ElementRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
@Component({
  selector: 'app-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './display.component.html',
  styleUrls: ['./display.component.scss']
})
export class DisplayComponent implements OnInit, AfterViewInit {
  studentData: any;

  @ViewChild('attendanceChart') attendanceChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('subjectChart') subjectChartRef!: ElementRef<HTMLCanvasElement>;

  attendanceChart!: Chart;
  subjectChart!: Chart;

  ngOnInit(): void {
    const data = localStorage.getItem('studentData');
    if (data) {
      this.studentData = JSON.parse(data);
    }
  }

  ngAfterViewInit(): void {
    if (this.studentData) {
      this.renderAttendanceChart();
      this.renderSubjectChart();
    }
  }

  private renderAttendanceChart() {
    const labels = this.studentData.months.map((m: any) => m.name);
    const scores = this.studentData.months.map((m: any) => m.score);

    this.attendanceChart = new Chart(this.attendanceChartRef.nativeElement, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Monthly Attendance (%)',
          data: scores,
          backgroundColor: '#42a5f5',
          borderColor: '#1e88e5',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        animation: false,
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            title: {
              display: true,
              text: 'Attendance %'
            }
          }
        }
      }
    });
  }

  private renderSubjectChart() {
    const labels = this.studentData.subjects.map((s: any) => s.name);
    const scores = this.studentData.subjects.map((s: any) => s.score);

    this.subjectChart = new Chart(this.subjectChartRef.nativeElement, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Subject Scores',
          data: scores,
          backgroundColor: '#66bb6a',
          borderColor: '#388e3c',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        animation: false,
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            title: {
              display: true,
              text: 'Score (out of 100)'
            }
          }
        }
      }
    });
  }

downloadPDF(): void {
  const element = document.getElementById('pdfContent'); // Wrap your visible content with this ID

  if (element) {
    html2canvas(element, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('student-summary.pdf');
    });
  }
}
}
