import { Component, ElementRef, HostListener, OnDestroy, AfterViewInit, ViewChild, inject } from '@angular/core';
import Typed from 'typed.js';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements AfterViewInit, OnDestroy {
  @ViewChild('typed') typedEl!: ElementRef<HTMLSpanElement>;
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private typed?: Typed;

  stats = [
  { value: '~80%', label: 'Fewer security findings' },
  { value: '2', label: 'Scrum certifications' },
  { value: '2021', label: 'In enterprise banking since' },
];

  tech = ['Angular', 'TypeScript', 'React', 'Python', 'Docker', 'Kubernetes', 'Azure DevOps', 'GitHub Actions', 'Google Cloud', 'Checkmarx', 'Terraform', 'Grafana'];

  @HostListener('mousemove', ['$event'])
  onMove(e: MouseEvent) {
    const el = this.host.nativeElement;
    el.style.setProperty('--mx', `${e.clientX}px`);
    el.style.setProperty('--my', `${e.clientY}px`);
  }

  ngAfterViewInit() {
    this.typed = new Typed(this.typedEl.nativeElement, {
      strings: ['Software Engineer', 'Aspiring Solution Architect', 'PSM I · PSPO I Certified', 'Security & CI/CD Advocate'],
      typeSpeed: 55,
      backSpeed: 30,
      backDelay: 1400,
      loop: true,
    });
  }

  ngOnDestroy() {
    this.typed?.destroy();
  }
}