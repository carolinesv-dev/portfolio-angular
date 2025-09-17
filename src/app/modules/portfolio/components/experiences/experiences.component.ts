import { Component, signal } from '@angular/core';
import { IExperiences } from '../../interface/IExperiences.interface';

@Component({
  selector: 'app-experiences',
  standalone: true,
  imports: [],
  templateUrl: './experiences.component.html',
  styleUrl: './experiences.component.scss',
})
export class ExperiencesComponent {
  public arrayExperiences = signal<IExperiences[]>([
    {
      summary: {
        strong: 'Front-end Developer',
        p: 'MMS Soluções | Setembro 2025 - Presente',
      },
      text: '<p>Desde que iniciei na MMS Soluções em setembro de 2025 até o presente, atuo como Front-end Developer, especializando-me em Angular, Typescript, Javascript, Tailwindcss, CSS, HTML.</p> <p>Minha experiência inclui a integração com Back-end, utilização de YouTrack, Scrum, git e Github, ng serve. Venho contribuindo para o desenvolvimento do projeto Sispec-Regulação até o momento para atender prefeituras de Sergipe, sendo um sistema voltado à atender a área da saúde, alcançando sucesso na sua aplicação.</p> <p>Além disso, destaco a criação de componentes altamente reutilizáveis e personalizáveis no front-end, utilizando Angular, para maior eficiência e qualidade do código.</p>',
    },
    {
      summary: {
        strong: 'Front-end Developer',
        p: 'IpêCode | Outubro 2024 - Presente',
      },
      text: '<p>Desde Outubro de 2024, atuo como front-end Developer na IpêCode, destacando-me nas skills React, Next, Typescript, Javascript, Redux, Tailwindcss, Styled-components, CSS, HTML</p> <p>Além disso, minha experiência abrange a integração com Back-end, Taiga.io, Scrum, git, Github. Atualmente, enfrento o desafio significativo de contribuir para o desenvolvimento do projeto ABNMO para uma OSC (Organização da Sociedade Civil), que atende mais de 300 pacientes que possuem uma doença rara chamada Neuromielite Óptica, para gerar métricas e repassar ao SUS (Sistema Único de Saúde), pois não ofere suporte a esses pacientes até o momento.</p> <p>Destaco também a criação de componentes altamente reutilizáveis e personalizáveis no front-end, utilizando React e Next, como parte do nosso compromisso com a eficiência e a qualidade do código.</p>',
    }
  ]);
}
