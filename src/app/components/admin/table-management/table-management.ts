import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TableService } from '../../../services/table.service';
import { HallService } from '../../../services/hall.service';

@Component({
  selector: 'app-table-management',
  imports: [],
  templateUrl: './table-management.html',
  styleUrl: './table-management.scss',
})
export class TableManagement implements OnInit {
tables: any[] = [];
  halls: any[] = [];
  tableForm: FormGroup;
  showForm: boolean = false;
  tableTypes = ['round', 'oval', 'square', 'rectangular'];

  // Reference data from the image
  tableConfigurations = {
    round: [
      { minSize: 36, maxSize: 49, minCapacity: 4, maxCapacity: 6 },
      { minSize: 50, maxSize: 59, minCapacity: 6, maxCapacity: 8 },
      { minSize: 60, maxSize: 70, minCapacity: 8, maxCapacity: 10 },
      { minSize: 76, maxSize: null, minCapacity: 10, maxCapacity: null }
    ],
    oval: [
      { dimensions: '42" x 72"', minSize: 36, maxSize: 60, minCapacity: 4, maxCapacity: 6 },
      { dimensions: '44" x 84"', minSize: 36, maxSize: 72, minCapacity: 6, maxCapacity: 10 },
      { dimensions: '48" x 96"', minSize: 44, maxSize: 84, minCapacity: 8, maxCapacity: 14 }
    ],
    square: [
      { minSize: 36, maxSize: 47, capacity: 4 },
      { minSize: 48, maxSize: 53, capacity: 6 },
      { minSize: 54, maxSize: 60, capacity: 8 },
      { minSize: 60, maxSize: null, capacity: 12 }
    ],
    rectangular: [
      { dimensions: '24" x 48"', minCapacity: 4, maxCapacity: 6 },
      { dimensions: '36" x 60"', minCapacity: 4, maxCapacity: 6 },
      { dimensions: '30" x 60"', minCapacity: 6, maxCapacity: 8 },
      { dimensions: '42" x 72"', minCapacity: 6, maxCapacity: 8 },
      { dimensions: '44" x 96"', minCapacity: 8, maxCapacity: 10 },
      { dimensions: '44" x 96"', minCapacity: 10, maxCapacity: null }
    ]
  };

  constructor(
    private fb: FormBuilder,
    private tableService: TableService,
    private hallService: HallService
  ) {
    this.tableForm = this.fb.group({
      hall_id: ['', Validators.required],
      table_type: ['', Validators.required],
      min_size: [''],
      max_size: [''],
      dimensions: [''],
      min_capacity: ['', Validators.required],
      max_capacity: [''],
      quantity: [1, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    this.loadHalls();
    this.loadTables();
  }

  loadHalls(): void {
    this.hallService.getAllHalls().subscribe({
      next: (halls) => {
        this.halls = halls;
      }
    });
  }

  loadTables(): void {
    this.tableService.getAllTables().subscribe({
      next: (tables) => {
        this.tables = tables;
      }
    });
  }

  onTableTypeChange(): void {
    const type = this.tableForm.get('table_type')?.value;
    if (type && this.tableConfigurations[type as keyof typeof this.tableConfigurations]) {
      // You can pre-fill configurations based on type
    }
  }

  onSubmit(): void {
    if (this.tableForm.valid) {
      this.tableService.createTable(this.tableForm.value).subscribe({
        next: () => {
          this.loadTables();
          this.tableForm.reset();
          this.showForm = false;
        }
      });
    }
  }
}
