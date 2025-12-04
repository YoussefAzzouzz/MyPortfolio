import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { Project } from '../../models/portfolio.models';

@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="projects" class="section">
      <div class="container">
        <h2 class="section-title text-center fade-in">
          <span class="text-gradient">Projets Académiques</span>
        </h2>
        
        <div class="projects-grid">
          <div *ngFor="let project of projects" class="project-card card">
            <h3>{{ project.name }}</h3>
            <p class="description">{{ project.description }}</p>
            
            <div class="features">
              <h4>Fonctionnalités :</h4>
              <ul>
                <li *ngFor="let feature of project.features">{{ feature }}</li>
              </ul>
            </div>
            
            <div class="technologies">
              <h4>Technologies :</h4>
              <div class="tech-tags">
                <span *ngFor="let tech of project.technologies" class="tech-tag">{{ tech }}</span>
              </div>
            </div>
            
            <div class="project-links" *ngIf="project.link || project.github">
              <a *ngIf="project.link" [href]="project.link" target="_blank" class="btn btn-primary btn-sm">
                Voir le projet
              </a>
              <a *ngIf="project.github" [href]="project.github" target="_blank" class="btn btn-outline btn-sm">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
    styles: [`
    .section-title {
      font-size: var(--font-size-4xl);
      margin-bottom: var(--spacing-3xl);
    }
    
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: var(--spacing-xl);
    }
    
    .project-card {
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    
    .project-card h3 {
      color: var(--color-text-primary);
      font-size: var(--font-size-xl);
      margin-bottom: var(--spacing-md);
    }
    
    .description {
      margin-bottom: var(--spacing-lg);
      flex-grow: 1;
    }
    
    .features {
      margin-bottom: var(--spacing-lg);
    }
    
    .features h4 {
      color: var(--color-text-primary);
      font-size: var(--font-size-base);
      margin-bottom: var(--spacing-sm);
    }
    
    .features ul {
      list-style: none;
      padding: 0;
    }
    
    .features li {
      position: relative;
      padding-left: var(--spacing-lg);
      margin-bottom: var(--spacing-xs);
      color: var(--color-text-secondary);
      font-size: var(--font-size-sm);
    }
    
    .features li::before {
      content: '▹';
      position: absolute;
      left: 0;
      color: var(--color-accent-primary);
    }
    
    .technologies {
      margin-bottom: var(--spacing-lg);
    }
    
    .technologies h4 {
      color: var(--color-text-primary);
      font-size: var(--font-size-base);
      margin-bottom: var(--spacing-sm);
    }
    
    .tech-tags {
      display: flex;
      flex-wrap: wrap;
      gap: var(--spacing-xs);
    }
    
    .tech-tag {
      padding: 4px var(--spacing-sm);
      background: rgba(139, 92, 246, 0.1);
      color: var(--color-accent-primary);
      border: 1px solid rgba(139, 92, 246, 0.3);
      border-radius: var(--radius-md);
      font-size: var(--font-size-xs);
      font-weight: 500;
    }
    
    .project-links {
      display: flex;
      gap: var(--spacing-sm);
      margin-top: auto;
    }
    
    .btn-sm {
      padding: var(--spacing-xs) var(--spacing-md);
      font-size: var(--font-size-sm);
    }
    
    @media (max-width: 768px) {
      .projects-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProjectsComponent implements OnInit {
    projects: Project[] = [];

    constructor(private portfolioService: PortfolioService) { }

    ngOnInit() {
        this.projects = this.portfolioService.getProjects();
    }
}
