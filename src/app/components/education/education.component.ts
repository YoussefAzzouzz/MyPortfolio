import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { Education } from '../../models/portfolio.models';

@Component({
    selector: 'app-education',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="education" class="section">
      <div class="container">
        <h2 class="section-title text-center fade-in">
          <span class="text-gradient">Formation</span>
        </h2>
        
        <div class="education-list">
          <div *ngFor="let edu of education" class="education-card card">
            <div class="education-icon">🎓</div>
            <div class="education-content">
              <h3>{{ edu.degree }}</h3>
              <h4>{{ edu.institution }}</h4>
              <p *ngIf="edu.specialty" class="specialty">{{ edu.specialty }}</p>
              <p class="period">{{ edu.startDate }} - {{ edu.endDate }}</p>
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
    
    .education-list {
      max-width: 800px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: var(--spacing-lg);
    }
    
    .education-card {
      display: flex;
      gap: var(--spacing-lg);
      align-items: start;
    }
    
    .education-icon {
      font-size: 3rem;
      flex-shrink: 0;
    }
    
    .education-content {
      flex: 1;
    }
    
    .education-content h3 {
      color: var(--color-text-primary);
      font-size: var(--font-size-xl);
      margin-bottom: var(--spacing-xs);
    }
    
    .education-content h4 {
      color: var(--color-accent-primary);
      font-size: var(--font-size-lg);
      margin-bottom: var(--spacing-sm);
    }
    
    .specialty {
      color: var(--color-text-secondary);
      font-style: italic;
      margin-bottom: var(--spacing-xs);
    }
    
    .period {
      color: var(--color-text-muted);
      font-size: var(--font-size-sm);
    }
  `]
})
export class EducationComponent implements OnInit {
    education: Education[] = [];

    constructor(private portfolioService: PortfolioService) { }

    ngOnInit() {
        this.education = this.portfolioService.getEducation();
    }
}
