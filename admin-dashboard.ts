import { Component } from '@angular/core';
import { ManageRooms } from '../manage-rooms/manage-rooms/manage-rooms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  imports: [ManageRooms,RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {
  adminName = 'Rahul'; // Replace with dynamic data
  totalBookings = { daily: 12, weekly: 84, monthly: 360 };
  availableRooms = 42;
}
