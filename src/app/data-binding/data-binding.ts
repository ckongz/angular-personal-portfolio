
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

  // 2. Property Binding
  skillLevel = 85;

  // 3. Event Binding
  increaseSkill(): void {
    this.skillLevel = Math.min(100, this.skillLevel + 5);
  }

  decreaseSkill(): void {
    this.skillLevel = Math.max(0, this.skillLevel - 5);
  }

  resetSkill(): void {
    this.skillLevel = 85;
  }

  // 4. Two-Way Binding
  visitorName = '';
  visitorMessage = '';

  clearMessage(): void {
    this.visitorName = '';
    this.visitorMessage = '';
  }
}
