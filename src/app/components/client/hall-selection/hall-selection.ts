import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HallService } from '../../../services/hall.service';
import { BookingService } from '../../../services/booking.service';

@Component({
  selector: 'app-hall-selection',
  imports: [],
  templateUrl: './hall-selection.html',
  styleUrl: './hall-selection.scss',
})
export class HallSelection  implements OnInit {
  halls: any[] = [];
  selectedDate: Date = new Date();
  selectedHall: any = null;
  timeSlots = [
    '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00',
    '17:00', '18:00', '19:00', '20:00'
  ];
  selectedTimeSlot: string = '';
  availabilityMap: Map<string, boolean> = new Map();

  constructor(
    private hallService: HallService,
    private bookingService: BookingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadHalls();
  }

  loadHalls(): void {
    this.hallService.getPublicHalls().subscribe({
      next: (halls) => {
        this.halls = halls;
        this.checkAllAvailability();
      }
    });
  }

  checkAllAvailability(): void {
    const dateStr = this.formatDate(this.selectedDate);
    
    this.halls.forEach(hall => {
      if (this.selectedTimeSlot) {
        this.checkHallAvailability(hall.id, dateStr, this.selectedTimeSlot);
      }
    });
  }

  checkHallAvailability(hallId: number, date: string, timeSlot: string): void {
    const startTime = timeSlot;
    const endTime = this.getNextTimeSlot(timeSlot);
    
    this.bookingService.checkAvailability({
      hall_id: hallId,
      booking_date: date,
      start_time: startTime,
      end_time: endTime
    }).subscribe({
      next: (response) => {
        this.availabilityMap.set(`${hallId}-${timeSlot}`, response.available);
      }
    });
  }

  formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  getNextTimeSlot(timeSlot: string): string {
    const [hours, minutes] = timeSlot.split(':').map(Number);
    const nextHour = (hours + 1) % 24;
    return `${nextHour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  }

  selectHall(hall: any): void {
    this.selectedHall = hall;
  }

  selectTimeSlot(slot: string): void {
    this.selectedTimeSlot = slot;
    this.checkAllAvailability();
  }

  isAvailable(hallId: number, timeSlot: string): boolean {
    return this.availabilityMap.get(`${hallId}-${timeSlot}`) || false;
  }

  proceedToBooking(): void {
    if (this.selectedHall && this.selectedTimeSlot) {
      this.router.navigate(['/client/booking'], {
        queryParams: {
          hallId: this.selectedHall.id,
          date: this.formatDate(this.selectedDate),
          time: this.selectedTimeSlot
        }
      });
    }
  }
}
5. Booking Form with Partition Logic
typescript
// src/app/components/client/booking-form/booking-form.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BookingService } from '../../../services/booking.service';
import { HallService } from '../../../services/hall.service';

@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.css']
})
export class BookingFormComponent implements OnInit {
  bookingForm: FormGroup;
  hall: any = null;
  childHalls: any[] = [];
  selectedSubHalls: number[] = [];
  tableTypes = ['round', 'oval', 'square', 'rectangular'];
  
  // From the image reference
  tableCapacityGuide = {
    round: [
      { size: '36" - 49"', capacity: '4-6 people' },
      { size: '50" - 59"', capacity: '6-8 people' },
      { size: '60" - 70"', capacity: '8-10 people' },
      { size: '76"+', capacity: '10+ people' }
    ],
    // ... other table types
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private bookingService: BookingService,
    private hallService: HallService
  ) {
    this.bookingForm = this.fb.group({
      booking_type: ['full', Validators.required],
      table_type: [''],
      table_size: [''],
      num_people: ['', Validators.required],
      special_requests: ['']
    });
  }

  ngOnInit(): void {
    const hallId = this.route.snapshot.queryParamMap.get('hallId');
    const date = this.route.snapshot.queryParamMap.get('date');
    const time = this.route.snapshot.queryParamMap.get('time');

    if (hallId) {
      this.loadHallDetails(+hallId);
      this.loadChildHalls(+hallId);
    }
  }

  loadHallDetails(hallId: number): void {
    this.hallService.getHallById(hallId).subscribe({
      next: (hall) => {
        this.hall = hall;
      }
    });
  }

  loadChildHalls(parentId: number): void {
    this.hallService.getChildHalls(parentId).subscribe({
      next: (halls) => {
        this.childHalls = halls;
      }
    });
  }

  onBookingTypeChange(): void {
    const type = this.bookingForm.get('booking_type')?.value;
    if (type === 'partial') {
      this.bookingForm.get('sub_halls')?.setValidators(Validators.required);
    } else {
      this.bookingForm.get('sub_halls')?.clearValidators();
    }
    this.bookingForm.get('sub_halls')?.updateValueAndValidity();
  }

  toggleSubHall(hallId: number): void {
    const index = this.selectedSubHalls.indexOf(hallId);
    if (index > -1) {
      this.selectedSubHalls.splice(index, 1);
    } else {
      this.selectedSubHalls.push(hallId);
    }
  }

  onSubmit(): void {
    if (this.bookingForm.valid) {
      const bookingData = {
        ...this.bookingForm.value,
        hall_id: this.hall.id,
        sub_halls: this.selectedSubHalls,
        booking_date: this.route.snapshot.queryParamMap.get('date'),
        start_time: this.route.snapshot.queryParamMap.get('time'),
        end_time: this.getNextTimeSlot(this.route.snapshot.queryParamMap.get('time') || '')
      };

      this.bookingService.createBooking(bookingData).subscribe({
        next: (response) => {
          alert('Booking created successfully!');
          this.router.navigate(['/client/my-bookings']);
        },
        error: (error) => {
          alert('Booking failed: ' + error.error.error);
        }
      });
    }
  }

  getNextTimeSlot(timeSlot: string): string {
    const [hours, minutes] = timeSlot.split(':').map(Number);
    const nextHour = (hours + 1) % 24;
    return `${nextHour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  }
}
