import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { Skill } from '../../models/portfolio.models';

@Component({
    selector: 'app-skills',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="skills" class="section" style="background: var(--color-bg-secondary);">
      <div class="container">
        <h2 class="section-title text-center fade-in">
          <span class="text-gradient">Compétences & Technologies</span>
        </h2>
        
        <div class="skills-container">
          <div class="skill-category">
            <h3>Frontend</h3>
            <div class="skills-grid">
              <div *ngFor="let skill of getSkillsByCategory('frontend')" class="skill-card card">
                <div class="skill-name">{{ skill.name }}</div>
                <div class="skill-bar" *ngIf="skill.proficiency">
                  <div class="skill-progress" [style.width.%]="skill.proficiency"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="skill-category">
            <h3>Backend</h3>
            <div class="skills-grid">
              <div *ngFor="let skill of getSkillsByCategory('backend')" class="skill-card card">
                <div class="skill-name">{{ skill.name }}</div>
                <div class="skill-bar" *ngIf="skill.proficiency">
                  <div class="skill-progress" [style.width.%]="skill.proficiency"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="skill-category">
            <h3>Databases</h3>
            <div class="skills-grid">
              <div *ngFor="let skill of getSkillsByCategory('database')" class="skill-card card">
                <div class="skill-name">{{ skill.name }}</div>
                <div class="skill-bar" *ngIf="skill.proficiency">
                  <div class="skill-progress" [style.width.%]="skill.proficiency"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="skill-category">
            <h3>Tools & DevOps</h3>
            <div class="skills-grid">
              <div *ngFor="let skill of getSkillsByCategory('tools')" class="skill-card card">
                <div class="skill-name">{{ skill.name }}</div>
                <div class="skill-bar" *ngIf="skill.proficiency">
                  <div class="skill-progress" [style.width.%]="skill.proficiency"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="skill-category">
            <h3>Testing</h3>
            <div class="skills-grid">
              <div *ngFor="let skill of getSkillsByCategory('testing')" class="skill-card card">
                <div class="skill-name">{{ skill.name }}</div>
                <div class="skill-bar" *ngIf="skill.proficiency">
                  <div class="skill-progress" [style.width.%]="skill.proficiency"></div>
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
    
    .skills-container {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-2xl);
    }
    
    .skill-category h3 {
      color: var(--color-text-primary);
      font-size: var(--font-size-2xl);
      margin-bottom: var(--spacing-lg);
      text-align: center;
    }
    
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: var(--spacing-md);
    }
    
    .skill-card {
      padding: var(--spacing-md);
      text-align: center;
    }
    
    .skill-name {
      color: var(--color-text-primary);
      font-weight: 600;
      margin-bottom: var(--spacing-sm);
    }
    
    .skill-bar {
      width: 100%;
      height: 6px;
      background: var(--color-bg-tertiary);
      border-radius: var(--radius-full);
      overflow: hidden;
    }
    
    .skill-progress {
      height: 100%;
      background: var(--color-accent-gradient);
      border-radius: var(--radius-full);
      transition: width 1s ease-out;
    }
    
    @media (max-width: 768px) {
      .skills-grid {
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      }
    }
  `]
})
export class SkillsComponent implements OnInit {
    skills: Skill[] = [];

    constructor(private portfolioService: PortfolioService) { }

    ngOnInit() {
        this.skills = this.portfolioService.getSkills();
    }

    getSkillsByCategory(category: string): Skill[] {
        return this.skills.filter(skill => skill.category === category);
    }
}
