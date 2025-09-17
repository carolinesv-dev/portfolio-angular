import { Component, inject, signal } from '@angular/core';
import { IProjects } from '../../interface/IProjects.interface';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EDialogPanelClass } from '../../enum/EDialogPanelClass.enum';
import { DialogProjectsComponent } from '../dialog/dialog-projects/dialog-projects.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [MatDialogModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'], // Corrigido de styleUrl para styleUrls
})
export class ProjectsComponent {
  #dialog = inject(MatDialog);

  public arrayProjects = signal<IProjects[]>([
    {
      src: 'assets/img/projects/pf.png',
      alt: 'Projeto Portfólio',
      title: 'Projeto Portfólio',
      with: '100px',
      height: '51px',
      description: `
        <p>
          Este é um portfólio pessoal moderno desenvolvido com Angular 17+, utilizando componentes standalone, lazy loading visual, e boas práticas de arquitetura.
          Aplicação Single Page Application (SPA) feita com Angular, cujo objetivo é apresentar de forma elegante e performática as informações pessoais, conhecimentos, experiências e projetos desenvolvidos.
        </p>
        <p>
          <strong>Como funciona:</strong>
        </p>
        <ul>
          <li>O componente raiz (<code>AppComponent</code>) usa <code>&lt;router-outlet&gt;</code> para renderizar as rotas.</li>
          <li>A rota principal carrega o <code>HomeComponent</code>, que apresenta as seções:
            <ul>
              <li>Cabeçalho (<code>&lt;app-header /&gt;</code>)</li>
              <li>Conhecimentos (<code>&lt;app-knowledge /&gt;</code>)</li>
              <li>Experiências (<code>&lt;app-experiences /&gt;</code>)</li>
              <li>Projetos (<code>&lt;app-projects /&gt;</code>) que são carregados de forma adiada (<code>@defer</code>) apenas quando visíveis na tela.</li>
            </ul>
          </li>
        </ul>
        <p>
          <strong>Observações:</strong>
        </p>
        <ul>
          <li>Uso de diretivas Angular <code>@defer</code>, <code>@placeholder</code> e <code>@error</code> para otimização da experiência do usuário.</li>
          <li>A estilização é feita com SCSS, organizando estilos base, componentes, layout e tema.</li>
          <li>Componentes standalone importando apenas os módulos necessários.</li>
          <li>Modularização para facilitar manutenção e escalabilidade.</li>
          <li>Interfaces e enums para maior segurança e clareza no código.</li>
        </ul>
        <p>
          <strong>Tecnologias utilizadas:</strong>
        </p>
        <table>
          <thead>
            <tr>
              <th>Tecnologia</th>
              <th>Descrição</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Angular 17+</td>
              <td>Framework principal</td>
            </tr>
            <tr>
              <td>Angular Router</td>
              <td>Roteamento</td>
            </tr>
            <tr>
              <td>Angular Standalone Components</td>
              <td>Modularização simplificada</td>
            </tr>
            <tr>
              <td>Angular Directives (<code>@defer</code>)</td>
              <td>Lazy loading visual</td>
            </tr>
            <tr>
              <td>SCSS (SASS)</td>
              <td>Pré-processador CSS</td>
            </tr>
            <tr>
              <td>TypeScript</td>
              <td>Tipagem estática</td>
            </tr>
            <tr>
              <td>Angular Animations</td>
              <td>Animações para a interface</td>
            </tr>
            <tr>
              <td>CSS Custom Properties</td>
              <td>Temas e cores reutilizáveis</td>
            </tr>
          </tbody>
        </table>
      `,
      links: [
        {
          name: 'Projeto Portfólio',
          href: '',
        },
      ],
    },
    {
      src: 'assets/img/projects/tl.png',
      alt: 'Projeto ToDoList',
      title: 'Projeto ToDoList',
      with: '100px',
      height: '51px',
      description: `
        <p>
          Esse é um gerenciador de tarefas (ToDoList) que permite adicionar, visualizar, concluir, remover tarefas e ver detalhes. 
          Foi construído usando <strong>React</strong> com <strong>Next.js</strong> e é totalmente responsivo.
        </p>
        <p>
          <strong>Funcionalidades:</strong> Adicionar, listar, concluir, remover e contar tarefas.
        </p>
        <p>
          <strong>Tecnologias:</strong><br/>
          React, Next.js, TypeScript, Context API, Reducer, Axios, React Icons, CSS Modules.
        </p>
        <p>
          O código é modular, com contexto de tarefas e uso de reducer para atualização de estado eficiente.
        </p>
      `,
      links: [
        {
          name: 'Projeto ToDoList',
          href: 'https://todo-list-next-seven.vercel.app/',
        },
      ],
    },
    {
      src: 'assets/img/projects/fd.png',
      alt: 'Projeto IgniteFeed',
      title: 'Projeto IgniteFeed',
      with: '100px',
      height: '51px',
      description: `
        <p>
          Feed de Notícias desenvolvido com React (Vite), HTML, CSS e TypeScript. 
          Responsivo e com funcionalidades como posts, comentários e interações.
        </p>
        <p>
          <strong>Tecnologias:</strong><br/>
          React com <code>useState</code>, TypeScript, CSS Modules, date-fns.
        </p>
        <p>
          Gerenciamento de estado com funções de evento e renderização reativa.
        </p>
      `,
      links: [
        {
          name: 'Projeto IgniteFeed',
          href: 'https://ignite-feed-gray-beta.vercel.app/',
        },
      ],
    },
    {
      src: 'assets/img/projects/gf.png',
      alt: 'Projeto GitFav',
      title: 'Projeto GitFav',
      with: '100px',
      height: '51px',
      description: `
        <p>
          GitFav é um gerenciador de favoritos para usuários do GitHub. Busca, adiciona e remove perfis, armazenando localmente.
        </p>
        <p>
          <strong>Funcionalidades:</strong> Busca de usuários, exibição de repositórios/seguidores, persistência em LocalStorage.
        </p>
        <p>
          <strong>Tecnologias:</strong><br/>
          HTML, CSS, JavaScript (DOM API, Fetch API, LocalStorage, ES Modules).
        </p>
        <p>
          Projeto com foco em promises, herança, imutabilidade e boas práticas de modularização.
        </p>
      `,
      links: [
        {
          name: 'Projeto GitFav',
          href: 'https://git-fav-gilt.vercel.app/',
        },
      ],
    },
    {
      src: 'assets/img/projects/uv.png',
      alt: 'Projeto Universe',
      title: 'Projeto Universe',
      with: '100px',
      height: '51px',
      description: `
        <p>
          O projeto Universe é uma SPA que simula a navegação entre páginas sem recarregar o site. 
          Utiliza JavaScript para atualizar o conteúdo dinamicamente conforme a URL.
        </p>
        <p>
          <strong>Funcionalidades:</strong> Roteamento customizado e injeção de conteúdo sem recarregar.
        </p>
        <p>
          <strong>Tecnologias:</strong> HTML, CSS, JavaScript (DOM e manipulação de rotas).
        </p>
      `,
      links: [
        {
          name: 'Projeto Universe',
          href: 'https://universe-six-omega.vercel.app/',
        },
      ],
    },
    {
      src: 'assets/img/projects/ft.png',
      alt: 'Projeto FocusTimer',
      title: 'Projeto FocusTimer',
      with: '100px',
      height: '51px',
      description: `
        <p>
          FocusTimer é um cronômetro com modos claro/escuro, sons de fundo e foco em produtividade. 
          Simples e eficaz, ideal para manter o foco em tarefas específicas.
        </p>
        <p>
          <strong>Tecnologias:</strong><br/>
          HTML, CSS (modo dark/light), JavaScript com ES Modules e manipulação de DOM.
        </p>
      `,
      links: [
        {
          name: 'Projeto FocusTimer',
          href: 'https://git-fav-rbmn.vercel.app/',
        },
      ],
    },
    {
      src: 'assets/img/projects/bs.png',
      alt: 'Projeto Biscoito da Sorte',
      title: 'Projeto Biscoito da Sorte',
      with: '100px',
      height: '51px',
      description: `
        <p>
          Aplicativo interativo onde o usuário pode abrir um biscoito da sorte e visualizar uma mensagem aleatória.
        </p>
        <p>
          <strong>Tecnologias:</strong><br/>
          HTML (com duas telas screen1/screen2), CSS (animações e responsividade), JavaScript (toggle e EventListeners).
        </p>
        <p>
          <strong>Acessibilidade:</strong> suporte a teclado (<kbd>Enter</kbd>) e uso de unidades <code>rem</code> para responsividade.
        </p>
      `,
      links: [
        {
          name: 'Biscoito da sorte',
          href: 'https://biscoito-da-sorte-dj7g.vercel.app/',
        },
      ],
    },
  ]);

  public openDialog(data: IProjects) {
    this.#dialog.open(DialogProjectsComponent, {
      data,
      panelClass: EDialogPanelClass.PROJECTS,
    });
  }
}