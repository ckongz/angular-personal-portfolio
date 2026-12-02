
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {

  // 1. Interpolation
  fullName = 'Sophia Casey M. Ong';
  course = 'BS Information Technology';
  specialization = 'Web Development';
  skillName = 'Angular Development';

  skillLevel = 40;

  increaseSkill(): void {
    this.skillLevel = Math.min(this.skillLevel + 10, 100);
  }

  decreaseSkill(): void {
    this.skillLevel = Math.max(this.skillLevel - 10, 0);
  }

  resetSkill(): void {
    this.skillLevel = 40;
}

  // 4. Two-Way Binding
  visitorName = '';
  visitorMessage = '';

  clearMessage(): void {
    this.visitorName = '';
    this.visitorMessage = '';
  }
}
