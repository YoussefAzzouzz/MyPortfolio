import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { Experience } from '../../models/portfolio.models';

@Component({
    selector: 'app-experience',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="experience" class="section" style="background: var(--color-bg-secondary);">
      <div class="container">
        <h2 class="section-title text-center fade-in">
          <span class="text-gradient">Expérience Professionnelle</span>
        </h2>
        
        <div class="timeline">
          <div *ngFor="let exp of experiences; let i = index" 
               class="timeline-item"
               [class.left]="i % 2 === 0"
               [class.right]="i % 2 !== 0">
            <div class="timeline-content card">
              <div class="timeline-date">{{ exp.startDate }} - {{ exp.endDate }}</div>
              <h3>{{ exp.title }}</h3>
              <h4>{{ exp.company }}</h4>
              <p class="description">{{ exp.description }}</p>
              
              <div class="achievements">
                <h5>Réalisations :</h5>
                <ul>
                  <li *ngFor="let achievement of exp.achievements">{{ achievement }}</li>
                </ul>
              </div>
              
              <div class="technologies">
                <span *ngFor="let tech of exp.technologies" class="tech-tag">{{ tech }}</span>
              </div>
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
    
    .timeline {
      position: relative;
      max-width: 1000px;
      margin: 0 auto;
    }
    
    .timeline::before {
      content: '';
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      width: 2px;
      height: 100%;
      background: var(--color-accent-gradient);
    }
    
    .timeline-item {
      position: relative;
      margin-bottom: var(--spacing-3xl);
      width: 50%;
    }
    
    .timeline-item.left {
      padding-right: var(--spacing-2xl);
      text-align: right;
    }
    
    .timeline-item.right {
      padding-left: var(--spacing-2xl);
      margin-left: 50%;
    }
    
    .timeline-item::before {
      content: '';
      position: absolute;
      top: 0;
      width: 20px;
      height: 20px;
      background: var(--color-accent-primary);
      border: 4px solid var(--color-bg-secondary);
      border-radius: 50%;
      box-shadow: var(--shadow-glow);
    }
    
    .timeline-item.left::before {
      right: -10px;
    }
    
    .timeline-item.right::before {
      left: -10px;
    }
    
    .timeline-content {
      text-align: left;
    }
    
    .timeline-date {
      display: inline-block;
      padding: var(--spacing-xs) var(--spacing-md);
      background: var(--color-accent-gradient);
      color: var(--color-text-primary);
      border-radius: var(--radius-full);
      font-size: var(--font-size-sm);
      font-weight: 600;
      margin-bottom: var(--spacing-md);
    }
    
    .timeline-content h3 {
      color: var(--color-text-primary);
      font-size: var(--font-size-xl);
      margin-bottom: var(--spacing-sm);
    }
    
    .timeline-content h4 {
      color: var(--color-accent-primary);
      font-size: var(--font-size-lg);
      margin-bottom: var(--spacing-md);
    }
    
    .description {
      margin-bottom: var(--spacing-md);
    }
    
    .achievements {
      margin-bottom: var(--spacing-md);
    }
    
    .achievements h5 {
      color: var(--color-text-primary);
      font-size: var(--font-size-base);
      margin-bottom: var(--spacing-sm);
    }
    
    .achievements ul {
      list-style: none;
      padding: 0;
    }
    
    .achievements li {
      position: relative;
      padding-left: var(--spacing-lg);
      margin-bottom: var(--spacing-sm);
      color: var(--color-text-secondary);
    }
    
    .achievements li::before {
      content: '▹';
      position: absolute;
      left: 0;
      color: var(--color-accent-primary);
      font-size: var(--font-size-lg);
    }
    
    .technologies {
      display: flex;
      flex-wrap: wrap;
      gap: var(--spacing-xs);
    }
    
    .tech-tag {
      padding: var(--spacing-xs) var(--spacing-sm);
      background: rgba(139, 92, 246, 0.1);
      color: var(--color-accent-primary);
      border: 1px solid rgba(139, 92, 246, 0.3);
      border-radius: var(--radius-md);
      font-size: var(--font-size-sm);
      font-weight: 500;
    }
    
    @media (max-width: 768px) {
      .timeline::before {
        left: 20px;
      }
      
      .timeline-item {
        width: 100%;
        padding-left: var(--spacing-2xl) !important;
        padding-right: 0 !important;
        margin-left: 0 !important;
        text-align: left !important;
      }
      
      .timeline-item::before {
        left: 11px !important;
      }
    }
  `]
})
export class ExperienceComponent implements OnInit {
    experiences: Experience[] = [];

    constructor(private portfolioService: PortfolioService) { }

    ngOnInit() {
        this.experiences = this.portfolioService.getExperiences();
    }
}
