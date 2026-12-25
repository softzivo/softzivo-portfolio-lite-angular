import { Component, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { type Project } from '@/content';

@Component({
  selector: 'app-project-card',
  imports: [NgTemplateOutlet, RouterLink],
  host: { class: 'contents' },
  templateUrl: './project-card.html',
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly level = input<'h2' | 'h3'>('h3');
}
