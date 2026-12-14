import { Component } from '@angular/core';
import { Flip } from '../../directives/flip';

@Component({
  selector: 'app-about',
  imports: [Flip],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
  export class About {
  skillGroups = [
    {
      title: 'Architecture & Governance',
      items: ['RFC solution design', 'Impact analysis', 'Architectural trade-offs', 'API contract alignment', 'Monorepo strategy', 'Technical documentation'],
    },
    {
      title: 'Agile & Leadership',
      items: ['Scrum Master (PSM I)', 'Product Owner (PSPO I)', 'Backlog refinement', 'Stakeholder prioritization', 'Mentoring'],
    },
    {
      title: 'Web & Application',
      items: ['Angular 17–21', 'TypeScript', 'JavaScript', 'React', 'NgRx', 'Python', 'HTML5', 'SCSS', 'Tailwind CSS', 'Bootstrap', 'REST APIs', 'Figma'],
    },
    {
      title: 'Security & Quality',
      items: ['Checkmarx (SAST/SCA)', 'Trivy', 'OWASP & AppSec', 'Client-side encryption', 'Jest', 'SIT/UAT coordination'],
    },
    {
      title: 'CI/CD & Cloud',
      items: ['Azure DevOps', 'GitHub Actions', 'Git', 'Docker', 'Kubernetes', 'Terraform', 'Prometheus', 'Grafana', 'Google Cloud', 'Microsoft Azure'],
    },
  ];

  experience = [
    {
      role: 'Software Developer, SOA & Integration Development',
      company: 'Equity Bank Holdings Limited',
      period: 'May 2023 – Present',
      points: [
        'Represent Front-End engineering at pre-dev sign-offs, RFC solution and impact analysis, SIT, InfoSec and CAB reviews, translating trade-offs and technical risk for non-technical stakeholders.',
        'Played a central role in cutting security scan findings by about 80%: upgraded Angular 17 to 21, encrypted client-side storage and coached junior developers on secure coding.',
        'Designed and built an in-branch document web-capture (auto-scan) solution from an open-ended problem, from research and architecture to prototype, agile sprints and InfoSec readiness.',
        'Contributed to the V1 to V2 platform migration, weighing reusability and backward-compatibility trade-offs, and to team-wide monorepo research.',
        'Maintain Jest test suites enforced in Azure DevOps CI gates before builds and PR approval.',
        'Mentor junior developers, align with backend developers on API design and production debugging, and maintain architecture documentation on the team wiki.',
      ],
    },
    {
      role: 'Graduate Trainee, DevOps & Front-End Angular',
      company: 'Smart Applications Limited',
      period: 'Mar 2023 – May 2023',
      points: [
        'Worked hands-on with CI/CD pipelines, Docker containerization and Kubernetes cluster operations.',
        'Supported Angular front-end feature development.',
      ],
    },
    {
      role: 'Software Engineering Intern',
      company: 'Equity Bank Holdings Limited',
      period: 'Jul 2021 – Sep 2021',
      points: [
        'Researched face recognition and Azure Cognitive Services and built a digital-identity authentication and two-step verification prototype, later 3rd runner-up at Equity Hackathon 2022.',
        'Gathered requirements and built a Human Resource Management web application with the HR department.',
      ],
    },
    {
      role: 'Software Development Intern',
      company: 'Intelligent Technologies',
      period: 'May 2018 – Sep 2018',
      points: ['Collaborated on a cross-platform Hostel Management mobile app for university student housing.'],
    },
  ];

  education = [
    { title: 'MSc Financial Engineering', detail: 'WorldQuant University, in progress' },
    { title: 'BSc Computer Science', detail: 'University of Nairobi, 2017 – 2022' },
  ];

  certifications = [
    'Professional Scrum Master I (PSM I)',
    'Professional Scrum Product Owner I (PSPO I)',
    'Google Cloud Architect: Cloud Design',
    'Application Security for Developers & DevOps',
    'AI Engineer Core & Agentic Tracks (ongoing)',
    'Generative AI: Advanced Techniques for IT & Business Transformation',
    'Angular Deep Dive (Angular 18)',
    'NgRx & Mastering TypeScript',
    'Angular Testing: Unit & E2E',
    'React and TypeScript',
    'WorldQuant: Foundations of Financial Engineering',
    'Huawei: Overview of AI',
  ];

  achievements = [
    { title: 'Equity Hackathon 2022, 3rd runner-up', text: 'Face-recognition prototype using Azure Cognitive Services.' },
    { title: 'National Science Congress 2016, 1st runner-up', text: 'Designed a multi-centurial calendar and led the team to Nationals.' },
  ];
}
