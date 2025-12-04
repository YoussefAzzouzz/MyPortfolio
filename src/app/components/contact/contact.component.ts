import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { ContactInfo } from '../../models/portfolio.models';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="contact" class="section">
      <div class="container">
        <h2 class="section-title text-center fade-in">
          <span class="text-gradient">Contactez-moi</span>
        </h2>
        
        <div class="contact-content">
          <p class="contact-intro">
            Je suis actuellement à la recherche d'un stage PFE de 6 mois à partir de janvier 2026.
            N'hésitez pas à me contacter pour discuter de vos opportunités !
          </p>
          
          <div class="contact-methods">
            <a [href]="'mailto:' + contactInfo.email" class="contact-card card">
              <span class="contact-icon">📧</span>
              <h3>Email</h3>
              <p>{{ contactInfo.email }}</p>
            </a>
            
            <a [href]="'tel:' + contactInfo.phone" class="contact-card card">
              <span class="contact-icon">📱</span>
              <h3>Téléphone</h3>
              <p>{{ contactInfo.phone }}</p>
            </a>
            
            <a [href]="'https://' + contactInfo.github" target="_blank" class="contact-card card">
              <span class="contact-icon">💻</span>
              <h3>GitHub</h3>
              <p>{{ contactInfo.github }}</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
    styles: [`
    .section-title {
      font-size: var(--font-size-4xl);
      margin-bottom: var(--spacing-xl);
    }
    
    .contact-content {
      max-width: 900px;
      margin: 0 auto;
    }
    
    .contact-intro {
      text-align: center;
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      margin-bottom: var(--spacing-3xl);
      line-height: 1.8;
    }
    
    .contact-methods {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: var(--spacing-xl);
    }
    
    .contact-card {
      text-align: center;
      padding: var(--spacing-xl);
      text-decoration: none;
      display: block;
      transition: all var(--transition-base);
    }
    
    .contact-card:hover {
      transform: translateY(-8px);
    }
    
    .contact-icon {
      font-size: 3rem;
      display: block;
      margin-bottom: var(--spacing-md);
    }
    
    .contact-card h3 {
      color: var(--color-text-primary);
      font-size: var(--font-size-xl);
      margin-bottom: var(--spacing-sm);
    }
    
    .contact-card p {
      color: var(--color-accent-primary);
      font-weight: 500;
      word-break: break-all;
    }
    
    @media (max-width: 768px) {
      .contact-methods {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ContactComponent implements OnInit {
    contactInfo!: ContactInfo;

    constructor(private portfolioService: PortfolioService) { }

    ngOnInit() {
        this.contactInfo = this.portfolioService.getContactInfo();
    }
}
