import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { AuthGuard } from '../app/services/auth.guard';
import { AdminGuard } from '../app/services/admin.guard';
import { HallSelection } from './components/client/hall-selection/hall-selection';

import { TableManagement } from './components/admin/table-management/table-management';
import { HallManagement } from './components/admin/hall-management/hall-management';
import { BookingManagement } from './components/admin/booking-management/booking-management';
import { UserManagement } from './components/admin/user-management/user-management';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'client/halls', component: HallSelection, canActivate: [AuthGuard] },
//   { path: 'client/booking', component: BookingForm, canActivate: [AuthGuard] },
//   { path: 'admin/dashboard', component: Dashboard, canActivate: [AdminGuard] },
  { path: 'admin/table-management', component: TableManagement, canActivate: [AdminGuard] },
  { path: 'admin/hall-management', component: HallManagement, canActivate: [AdminGuard] },
  { path: 'admin/booking-management', component: BookingManagement, canActivate: [AdminGuard] },
  { path: 'admin/user-management', component: UserManagement, canActivate: [AdminGuard] }
];