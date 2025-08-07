import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

type SortableKey = 'roomNumber' | 'roomType' | 'price' | 'availability' | 'maxOccupancy';

@Component({
  selector: 'app-manage-rooms',
  standalone :true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './manage-rooms.html',
  styleUrl: './manage-rooms.css'
})

export class ManageRooms {
 
  rooms = [
    {
      roomNumber: 101,
      roomType: 'Single',
      price: 1500,
      availability: 'Available',
      amenities: ['Wi-Fi', 'TV'],
      maxOccupancy: 2
    },
    {
      roomNumber: 102,
      roomType: 'Suite',
      price: 3000,
      availability: 'Not Available',
      amenities: ['Wi-Fi', 'TV', 'Mini-Bar'],
      maxOccupancy: 4
    },
    // Add more mock data or fetch from backend
  ];

  roomTypes = ['Single', 'Double', 'Suite'];

  searchTerm = '';
  filterRoomType = '';
  filterStatus = '';
  filterDate = '';
  sortKey = '';
  sortAsc = true;
//Add
  showAddRoomForm = false;
  showEditRoomForm = false;

 newRoom = {
    roomNumber: 0,
    roomType: '',
    price: 0,
    availability: '',
    amenitiesInput: '',
    maxOccupancy: 1
  };

  editRoomModel = {
    roomNumber: 0,
    roomType: '',
    price: 0,
    availability: '',
    amenitiesInput: '',
    maxOccupancy: 1
  };

  get filteredRooms() {
    let result = this.rooms;

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(
        r => r.roomNumber.toString().includes(term) || r.roomType.toLowerCase().includes(term)
      );
    }

    if (this.filterRoomType) {
      result = result.filter(r => r.roomType === this.filterRoomType);
    }

    if (this.filterStatus) {
      result = result.filter(r => r.availability === this.filterStatus);
    }

    if (this.sortKey) {
      const key = this.sortKey as SortableKey;
      result = result.sort((a, b) => {
        const valA = a[key]
        const valB = b[key]
        return this.sortAsc ? (valA > valB ? 1 : -1) : (valA < valB ? 1 : -1);
      });
    }

    return result;
  }

  sortBy(key: string) {
    if (this.sortKey === key) {
      this.sortAsc = !this.sortAsc;
    } else {
      this.sortKey = key;
      this.sortAsc = true;
    }
  }

  applyFilters() {
    // Will auto-apply because filters are reactive (using getters)
  }

  openEditForm(room: any) {
    this.editRoomModel = {
      roomNumber: room.roomNumber,
      roomType: room.roomType,
      price: room.price,
      availability: room.availability,
      amenitiesInput: room.amenities.join(', '),
      maxOccupancy: room.maxOccupancy
    };
    this.showEditRoomForm = true;
  }

  updateRoom() {
    const index = this.rooms.findIndex(r => r.roomNumber === this.editRoomModel.roomNumber);
    if (index !== -1) {
      this.rooms[index] = {
        roomNumber: this.editRoomModel.roomNumber,
        roomType: this.editRoomModel.roomType,
        price: this.editRoomModel.price,
        availability: this.editRoomModel.availability,
        amenities: this.editRoomModel.amenitiesInput.split(',').map(a => a.trim()),
        maxOccupancy: this.editRoomModel.maxOccupancy
      };
    }
    this.showEditRoomForm = false;
  }

  deleteRoom(roomNumber: number) {
    if (confirm(`Are you sure you want to delete room ${roomNumber}?`)) {
      this.rooms = this.rooms.filter(r => r.roomNumber !== roomNumber);
    }
}

addRoom() {
    if (
      this.newRoom.roomNumber &&
      this.newRoom.roomType &&
      this.newRoom.price &&
      this.newRoom.availability &&
      this.newRoom.maxOccupancy
    ) {
      this.rooms.push({
        roomNumber: this.newRoom.roomNumber,
        roomType: this.newRoom.roomType,
        price: this.newRoom.price,
        availability: this.newRoom.availability,
        amenities: this.newRoom.amenitiesInput.split(',').map(a => a.trim()),
        maxOccupancy: this.newRoom.maxOccupancy
      });

      this.newRoom = {
        roomNumber: 0,
        roomType: '',
        price: 0,
        availability: '',
        amenitiesInput: '',
        maxOccupancy: 1
      };
      this.showAddRoomForm = false;
    } else {
      alert('Please fill all fields.');
    }
  }   
}


