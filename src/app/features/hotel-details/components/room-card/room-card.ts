import { Room } from './../../../hotels/models/room.model';
import { DecimalPipe } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
@Component({
  selector: 'app-room-card',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './room-card.html',
  styleUrl: './room-card.scss'
})
export class RoomCardComponent {
  @Input({ required: true }) room!: Room;
  @Output() selectRoom = new EventEmitter<Room>();
}

export { RoomCardComponent as RoomCard };
