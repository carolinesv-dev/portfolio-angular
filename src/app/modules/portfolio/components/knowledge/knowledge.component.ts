import { Component, signal } from '@angular/core';
import { IKnowledge } from '../../interface/IKnowledge.interface';
import { MatTooltipModule } from '@angular/material/tooltip';
@Component({
  selector: 'app-knowledge',
  standalone: true,
  imports: [MatTooltipModule],
  templateUrl: './knowledge.component.html',
  styleUrl: './knowledge.component.scss',
})
export class KnowledgeComponent {
  public arrayKnowledge = signal<IKnowledge[]>([
    {
      src: 'assets/icons/knowledge/react.svg',
      alt: 'React.js',
      tooltip: 'React.js',
    },
    {
      src: 'assets/icons/knowledge/next.svg',
      alt: 'Next.js',
      tooltip: 'Next.js',
    },
    {
      src: 'assets/icons/knowledge/javascript.svg',
      alt: 'JavaScript',
      tooltip: 'JavaScript',
    },
    {
      src: 'assets/icons/knowledge/angular.svg',
      alt: 'Angular',
      tooltip: 'Angular',
    },
    {
      src: 'assets/icons/knowledge/tailwindcss.svg',
      alt: 'Tailwind CSS',
      tooltip: 'Tailwind CSS',
    },
    {
      src: 'assets/icons/knowledge/html5.svg',
      alt: 'HTML5',
      tooltip: 'HTML5',
    },
    {
      src: 'assets/icons/knowledge/css3.svg',
      alt: 'CSS3',
      tooltip: 'CSS3',
    },
  ]);
}
