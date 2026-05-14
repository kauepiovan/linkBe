# LinkBe - Personal Tree Links

![alt text](image.png)

O LinkBe é uma página de agregador de links personalizada, inspirada no Linktree. O diferencial deste projeto é que toda a interface é gerada dinamicamente a partir de um arquivo de configuração JSON, permitindo que as informações do perfil e os links sejam alterados sem mexer diretamente no HTML.

Este projeto foi desenvolvido como um desafio técnico para consolidar conhecimentos em Manipulação de DOM, CSS moderno (Glassmorphism) e Arquitetura BEM.

## Funcionalidades
- Renderização Dinâmica: Informações como nome, avatar, descrição e links são consumidas de um arquivo profileSettings.json.

- UI Moderno: Design limpo utilizando efeitos de transparência (Backdrop Filter) e sombras suaves.

- Responsividade: Interface adaptável para dispositivos móveis e desktops (Mobile-First).

- Extensibilidade: Facilidade para adicionar novas redes sociais apenas atualizando o JSON.

- Interatividade: Feedback visual de hover e transições suaves nos botões.

## Tecnologias Utilizadas

- HTML5 (Semântico)

- CSS3 (Variáveis, Flexbox e Metodologia BEM)

- JavaScript ES6+ (Módulos, Fetch/Import de JSON e manipulação de DOM)

- Google Fonts (Roboto Flex)

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=html,css,javascript,vscode" />
  </a>
</p>

## Estrutura do projeto

```
├── public/              # Ativos estáticos (imagens, ícones SVG)
├── main.js              # Lógica principal e manipulação do DOM
├── styles.css           # Estilização completa (BEM)
├── profileSettings.json # Fonte de dados da aplicação
└── index.html           # Estrutura base da página
```

## Como rodar o projeto

Como o projeto utiliza JavaScript Modules (type="module"), o navegador exige que ele seja executado através de um servidor local por questões de segurança (CORS).

    Clone o repositório.

    Abra a pasta no VS Code.

    Use a extensão Live Server (clique com o botão direito no index.html -> Open with Live Server).

    Acesse http://127.0.0.1:5500 no seu navegador.

## Lições Aprendidas

- Arquitetura BEM: Organização de classes CSS para evitar conflitos e melhorar a legibilidade.

- Tratamento de Dados: Como separar a camada de dados (JSON) da camada de visualização (HTML).

- Performance: Uso de propriedades CSS eficientes para animações de entrada e estados de hover.

## Autor
Desenvolvido por **Kauê Piova** - *maio de 2025*