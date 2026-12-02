
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proficiency } from '../proficiency';

interface Project {
  name: string;
  description: string;
  technologies: string;
  icon: string;
  category: string;
}

type ProficiencyLevel = 'Beginner' | 'Intermediate' | 'Advanced';
type ProficiencyFilter = 'All' | ProficiencyLevel;

@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {

  // @if - Conditional Rendering
  showProjects = true;

  toggleProjects(): void {
    this.showProjects = !this.showProjects;
  }

  // @for - List Rendering
originalProjects: Project[] = [
  {
    name: 'Bonappe-Find',
    description: 'A restaurant discovery platform connecting users with places to eat.',
    technologies: 'Vue.js • Express • MongoDB',
    icon: '✦',
    category: 'WEB DEVELOPMENT'
  },
  {
    name: 'ALFI Website Redesign',
    description: 'A website redesign focused on accessibility, navigation and user experience.',
    technologies: 'Figma • UI/UX • Prototyping',
    icon: '✧',
    category: 'UI/UX DESIGN'
  },
  {
    name: 'Angular CV Portfolio',
    description: 'An interactive personal portfolio demonstrating Angular components and routing.',
    technologies: 'Angular • TypeScript • CSS',
    icon: '⌘',
    category: 'FRONTEND DEVELOPMENT'
  }
];

  projects: Project[] = [...this.originalProjects];

  // @empty - Empty Project List
  clearProjects(): void {
    this.projects = [];
  }

  restoreProjects(): void {
    this.projects = [...this.originalProjects];
  }

  // Proficiency data matching the Home page
  proficiencies: Proficiency[] = [
    { name: 'Frontend Development', level: 85 },
    { name: 'UI/UX Design', level: 90 },
    { name: 'Backend Development', level: 75 },
    { name: 'Database Management', level: 80 }
  ];

  // Selected proficiency filter
  selectedLevel: ProficiencyFilter = 'All';

  // Convert numerical percentages into proficiency levels
  getProficiencyLevel(level: number): ProficiencyLevel {
    if (level >= 85) {
      return 'Advanced';
    }

    if (level >= 60) {
      return 'Intermediate';
    }

    return 'Beginner';
  }

  // Filter proficiencies according to the selected level
  filteredProficiencies(): Proficiency[] {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }

    return this.proficiencies.filter(
      item => this.getProficiencyLevel(item.level) === this.selectedLevel
    );
  }
}
