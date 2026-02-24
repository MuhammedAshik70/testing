import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HallService } from '../../../services/hall.service';

@Component({
  selector: 'app-hall-management',
  imports: [],
  templateUrl: './hall-management.html',
  styleUrl: './hall-management.scss',
})
export class HallManagement {
 halls: any[] = [];
  hallForm: FormGroup;
  showForm: boolean = false;
  editMode: boolean = false;
  selectedHall: any = null;

  constructor(
    private fb: FormBuilder,
    private hallService: HallService
  ) {
    this.hallForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      parent_id: [null],
      is_vip: [false],
      is_public: [true],
      capacity: ['', Validators.required],
      width: ['', Validators.required],
      height: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadHalls();
  }

  loadHalls(): void {
    this.hallService.getAllHalls().subscribe({
      next: (halls) => {
        this.halls = halls;
      },
      error: (error) => {
        console.error('Error loading halls:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.hallForm.valid) {
      const hallData = this.hallForm.value;
      
      if (this.editMode && this.selectedHall) {
        this.hallService.updateHall(this.selectedHall.id, hallData).subscribe({
          next: () => {
            this.loadHalls();
            this.resetForm();
          }
        });
      } else {
        this.hallService.createHall(hallData).subscribe({
          next: () => {
            this.loadHalls();
            this.resetForm();
          }
        });
      }
    }
  }

  editHall(hall: any): void {
    this.selectedHall = hall;
    this.editMode = true;
    this.showForm = true;
    this.hallForm.patchValue(hall);
  }

  deleteHall(id: number): void {
    if (confirm('Are you sure you want to delete this hall?')) {
      this.hallService.deleteHall(id).subscribe({
        next: () => {
          this.loadHalls();
        }
      });
    }
  }

  resetForm(): void {
    this.hallForm.reset();
    this.editMode = false;
    this.selectedHall = null;
    this.showForm = false;
  }
}
