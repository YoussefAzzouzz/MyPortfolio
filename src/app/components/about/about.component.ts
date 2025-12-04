import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { ContactInfo } from '../../models/portfolio.models';

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="about" class="section">
      <div class="container">
        <h2 class="section-title text-center fade-in">
          <span class="text-gradient">À Propos</span>
        </h2>
        
        <div class="about-content">
          <div class="about-text slide-in-left">
            <h3>Qui suis-je ?</h3>
            <p>
              Étudiant en 3ème année cycle Ingénieur passionné par le développement web full-stack, 
              l'automatisation et l'IA. Je recherche un stage PFE de 6 mois à partir de janvier 2026 
              pour contribuer à des projets innovants et renforcer mes compétences techniques.
            </p>
            <p>
              Fort d'une expérience diversifiée en développement web et en automatisation de tests, 
              je suis constamment à la recherche de nouveaux défis techniques. Mon parcours m'a permis 
              de développer une expertise solide en Angular, Spring Boot, et en technologies d'IA.
            </p>
            
            <div class="languages">
              <h4>Langues</h4>
              <div class="language-list">
                <div *ngFor="let lang of languages" class="language-item">
                  <span class="lang-name">{{ lang.name }}</span>
                  <span class="lang-level">{{ lang.level }}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="contact-info slide-in-right">
            <div class="info-card glass">
              <h3>Informations de Contact</h3>
              <div class="info-items">
                <div class="info-item">
                  <span class="icon">📧</span>
                  <div>
                    <p class="label">Email</p>
                    <a [href]="'mailto:' + contactInfo.email">{{ contactInfo.email }}</a>
                  </div>
                </div>
                
                <div class="info-item">
                  <span class="icon">📱</span>
                  <div>
                    <p class="label">Téléphone</p>
                    <a [href]="'tel:' + contactInfo.phone">{{ contactInfo.phone }}</a>
                  </div>
                </div>
                
                <div class="info-item">
                  <span class="icon">💻</span>
                  <div>
                    <p class="label">GitHub</p>
                    <a [href]="'https://' + contactInfo.github" target="_blank">{{ contactInfo.github }}</a>
                  </div>
                </div>
                
                <div class="info-item">
                  <span class="icon">📍</span>
                  <div>
                    <p class="label">Localisation</p>
                    <p>{{ contactInfo.location }}</p>
                  </div>
                </div>
                
                <div class="info-item">
                  <span class="icon">🎂</span>
                  <div>
                    <p class="label">Date de naissance</p>
                    <p>{{ contactInfo.birthDate }}</p>
                  </div>
                </div>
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
    
    .about-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--spacing-3xl);
      align-items: start;
    }
    
    .about-text h3 {
      color: var(--color-text-primary);
      margin-bottom: var(--spacing-md);
    }
    
    .about-text p {
      margin-bottom: var(--spacing-md);
      line-height: 1.8;
    }
    
    .languages {
      margin-top: var(--spacing-xl);
    }
    
    .languages h4 {
      color: var(--color-text-primary);
      margin-bottom: var(--spacing-md);
    }
    
    .language-list {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-sm);
    }
    
    .language-item {
      display: flex;
      justify-content: space-between;
      padding: var(--spacing-sm);
      background: var(--color-bg-secondary);
      border-radius: var(--radius-md);
      border: 1px solid rgba(139, 92, 246, 0.1);
    }
    
    .lang-name {
      font-weight: 600;
      color: var(--color-text-primary);
    }
    
    .lang-level {
      color: var(--color-accent-primary);
    }
    
    .info-card {
      padding: var(--spacing-xl);
      border-radius: var(--radius-xl);
      height: 100%;
    }
    
    .info-card h3 {
      color: var(--color-text-primary);
      margin-bottom: var(--spacing-lg);
    }
    
    .info-items {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-lg);
    }
    
    .info-item {
      display: flex;
      gap: var(--spacing-md);
      align-items: start;
    }
    
    .icon {
      font-size: var(--font-size-2xl);
      flex-shrink: 0;
    }
    
    .label {
      font-size: var(--font-size-sm);
      color: var(--color-text-muted);
      margin-bottom: 2px;
    }
    
    .info-item a {
      color: var(--color-text-primary);
      word-break: break-all;
    }
    
    .info-item a:hover {
      color: var(--color-accent-primary);
    }
    
    .info-item p:not(.label) {
      color: var(--color-text-primary);
      margin: 0;
    }
    
    @media (max-width: 968px) {
      .about-content {
        grid-template-columns: 1fr;
        gap: var(--spacing-2xl);
      }
    }
  `]
})
export class AboutComponent implements OnInit {
    contactInfo!: ContactInfo;
    languages: any[] = [];

    constructor(private portfolioService: PortfolioService) { }

    ngOnInit() {
        this.contactInfo = this.portfolioService.getContactInfo();
        this.languages = this.portfolioService.getLanguages();
    }
}
