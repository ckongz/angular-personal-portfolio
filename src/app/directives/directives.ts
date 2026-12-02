
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Project {
  id: number;
  name: string;
  description: string;
  technologies: string;
  icon: string;
  category: string;
}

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
      id: 1,
      name: 'Bonappe-Find',
      description: 'A restaurant discovery platform connecting users with places to eat.',
      technologies: 'Vue.js • Express • MongoDB',
      icon: '✦',
      category: 'WEB DEVELOPMENT'
    },
    {
      id: 2,
      name: 'ALFI Website Redesign',
      description: 'A website redesign focused on accessibility, navigation and user experience.',
      technologies: 'Figma • UI/UX • Prototyping',
      icon: '✧',
      category: 'UI/UX DESIGN'
    },
    {
      id: 3,
      name: 'Angular CV Portfolio',
      description: 'An interactive personal portfolio demonstrating Angular components and routing.',
      technologies: 'Angular • TypeScript • CSS',
      icon: '⌘',
      category: 'FRONTEND DEVELOPMENT'
    }
  ];

  projects: Project[] = [...this.originalProjects];

  // @empty - Empty List Handling
  clearProjects(): void {
    this.projects = [];
  }

  restoreProjects(): void {
    this.projects = [...this.originalProjects];
  }

  // @switch - Multiple Conditions
  proficiency: string = 'Advanced';

  setProficiency(level: string): void {
    this.proficiency = level;
  }
}
