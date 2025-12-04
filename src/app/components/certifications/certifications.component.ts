import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { Certification } from '../../models/portfolio.models';

@Component({
    selector: 'app-certifications',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="certifications" class="section" style="background: var(--color-bg-secondary);">
      <div class="container">
        <h2 class="section-title text-center fade-in">
          <span class="text-gradient">Certifications</span>
        </h2>
        
        <div class="certifications-grid">
          <div *ngFor="let cert of certifications" class="cert-card card">
            <div class="cert-badge">
              <span class="badge-icon">🏆</span>
            </div>
            <h3>{{ cert.name }}</h3>
            <p class="issuer">{{ cert.issuer }}</p>
            <p *ngIf="cert.date" class="date">{{ cert.date }}</p>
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
    
    .certifications-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: var(--spacing-xl);
      max-width: 1000px;
      margin: 0 auto;
    }
    
    .cert-card {
      text-align: center;
      padding: var(--spacing-xl);
    }
    
    .cert-badge {
      width: 80px;
      height: 80px;
      margin: 0 auto var(--spacing-lg);
      background: var(--color-accent-gradient);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: var(--shadow-glow);
    }
    
    .badge-icon {
      font-size: 2.5rem;
    }
    
    .cert-card h3 {
      color: var(--color-text-primary);
      font-size: var(--font-size-lg);
      margin-bottom: var(--spacing-sm);
      line-height: 1.4;
    }
    
    .issuer {
      color: var(--color-accent-primary);
      font-weight: 600;
      margin-bottom: var(--spacing-xs);
    }
    
    .date {
      color: var(--color-text-muted);
      font-size: var(--font-size-sm);
    }
    
    @media (max-width: 768px) {
      .certifications-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class CertificationsComponent implements OnInit {
    certifications: Certification[] = [];

    constructor(private portfolioService: PortfolioService) { }

    ngOnInit() {
        this.certifications = this.portfolioService.getCertifications();
    }
}
