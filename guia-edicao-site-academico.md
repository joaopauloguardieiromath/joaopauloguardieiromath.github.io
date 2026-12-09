# Guia rápido de edição do site acadêmico

Este guia complementa o `README.md` do projeto. Ele reúne exemplos para você fazer alterações comuns no site usando o Visual Studio Code, sem precisar conhecer programação em profundidade.

## 1. Abrir e testar o site

1. Abra o Visual Studio Code.
2. Vá a **File → Open Folder** e selecione a pasta do site.
3. No painel esquerdo, abra o arquivo que deseja editar.
4. Com o Live Server instalado, clique com o botão direito em `index.html` e escolha **Open with Live Server**.
5. Salve as alterações (`Ctrl + S`). O navegador normalmente atualiza a página automaticamente.

Faça as alterações primeiro no computador. Quando estiver satisfeito, envie os arquivos atualizados para o GitHub, mantendo a estrutura de pastas.

## 2. Entender os arquivos principais

A estrutura planejada para o site é:

```text
site-academico/
├── index.html          # Início
├── research.html       # Pesquisa: artigos e preprints
├── events.html         # Eventos: página única com as seções de eventos
├── teaching.html       # Ensino: disciplinas e orientações
├── css/
│   └── style.css       # Aparência: cores, fontes, espaçamentos etc.
├── js/
│   └── main.js         # Funcionalidades, como a troca de idioma
└── assets/
    └── images/         # Fotos e logotipo
```

Os nomes podem variar caso você já tenha renomeado algum arquivo. Antes de criar ou alterar um link, confira o nome real do arquivo no painel do VS Code.

- Para mudar um texto, edite o arquivo `.html` da página correspondente.
- Para mudar cores, fontes ou espaçamentos, procure as regras em `css/style.css`.
- Para alterar comportamentos, como a troca de idioma, consulte `js/main.js`.

## 3. Criar uma nova aba (página)

Exemplo: criar uma página chamada **Extensão**.

### Passo 1 — Criar o arquivo

1. No painel do VS Code, clique com o botão direito na pasta principal do projeto.
2. Escolha **New File**.
3. Dê ao arquivo o nome `extension.html`.

### Passo 2 — Copiar uma página existente

Abra, por exemplo, `teaching.html`, selecione todo o conteúdo (`Ctrl + A`) e copie.
Cole no novo arquivo `extension.html`.

Isso preserva a estrutura visual do site, incluindo cabeçalho, navegação, rodapé e recursos de idioma.

Depois, altere o título da página e o conteúdo principal. Evite apagar os elementos de estrutura que não conhece.

### Passo 3 — Atualizar o menu de navegação

O menu aparece em mais de uma página. Localize nele os links de navegação, que terão uma estrutura semelhante a esta:

```html
<nav>
  <a href="index.html">Início</a>
  <a href="research.html">Pesquisa</a>
  <a href="events.html">Eventos</a>
  <a href="teaching.html">Ensino</a>
</nav>
```

Adicione a nova opção:

```html
<a href="extension.html">Extensão</a>
```

Repita a alteração do menu em **todas as páginas existentes**, para que a nova aba fique acessível independentemente da página em que o visitante estiver.

Se o menu tiver versões em português e inglês, mantenha as duas traduções. Siga o padrão já usado no próprio menu — por exemplo, os atributos `data-pt` e `data-en`, caso estejam presentes.

### Passo 4 — Testar

Salve os arquivos e clique na nova aba no navegador. Confira também se o menu continua funcionando nas demais páginas e se a troca de idioma não foi prejudicada.

> Dica: para criar uma nova página, é mais seguro copiar uma página existente do próprio site do que começar com um arquivo HTML em branco.

## 4. Transformar um texto em link

Em HTML, um link é criado com a etiqueta `<a>`.

### Link para outra página do próprio site

```html
<a href="research.html">Consulte minha página de pesquisa</a>
```

### Link para um site externo

```html
<a href="https://www.ufma.br/">Universidade Federal do Maranhão</a>
```

### Abrir o link em uma nova aba do navegador

```html
<a href="https://www.ufma.br/" target="_blank" rel="noopener noreferrer">
  Universidade Federal do Maranhão
</a>
```

O texto entre `<a>` e `</a>` é o que o visitante verá e poderá clicar. O endereço fica no atributo `href`.

### Link para um e-mail

```html
<a href="mailto:joao.guardieiro@ufma.br">Enviar e-mail</a>
```

Se você quiser que o endereço de e-mail apareça apenas como texto, sem ser clicável, escreva-o normalmente, sem usar `<a>`.

## 5. Disponibilizar um PDF dentro de uma disciplina

Você pode organizar os arquivos em pastas, para não misturar materiais de disciplinas diferentes. Por exemplo:

```text
arquivos/
└── disciplinas/
    ├── calculo-3/
    │   ├── plano-de-ensino.pdf
    │   └── lista-1.pdf
    └── algebra-linear/
        └── notas-de-aula.pdf
```

Crie as pastas no VS Code com o botão direito na pasta desejada e escolha **New Folder**. Depois, copie os PDFs para as pastas correspondentes.

Para criar um link para um PDF, use o caminho relativo a partir do arquivo HTML. Por exemplo, se `teaching.html` estiver na pasta principal:

```html
<a href="arquivos/disciplinas/calculo-3/lista-1.pdf" target="_blank">
  Lista de exercícios 1 (PDF)
</a>
```

Você pode colocar esse link dentro da seção da disciplina correspondente. Para adicionar outro PDF, copie o exemplo e altere o caminho e o texto.

**Atenção:** o nome e o caminho precisam corresponder exatamente aos do arquivo, inclusive espaços, acentos e letras maiúsculas/minúsculas. Para evitar problemas, prefira nomes simples, sem espaços ou acentos, como `lista-1.pdf`.

## 6. Formatar textos

Estes são alguns elementos HTML usados com frequência:

```html
<h2>Título de uma seção</h2>
<h3>Subtítulo</h3>

<p>Este é um parágrafo de texto.</p>

<strong>Texto em negrito</strong>
<em>Texto em itálico</em>

<ul>
  <li>Primeiro item</li>
  <li>Segundo item</li>
</ul>

<ol>
  <li>Primeiro item numerado</li>
  <li>Segundo item numerado</li>
</ol>
```

- `<h2>` e `<h3>` criam títulos e subtítulos.
- `<p>` cria um parágrafo.
- `<strong>` destaca um texto em negrito.
- `<em>` coloca um texto em itálico.
- `<ul>` cria uma lista com marcadores.
- `<ol>` cria uma lista numerada.
- Cada item de lista fica entre `<li>` e `</li>`.

As etiquetas devem ser fechadas. Por exemplo, abra um parágrafo com `<p>` e termine com `</p>`.

## 7. Inserir uma imagem

1. Copie a imagem para `assets/images/`.
2. No HTML, use o caminho relativo:

```html
<img src="assets/images/minha-foto.jpg" alt="Descrição da fotografia">
```

O atributo `alt` é uma descrição da imagem, útil para acessibilidade e para situações em que ela não carrega.

Use imagens otimizadas para a web (por exemplo, JPG, PNG ou WebP) e evite arquivos muito grandes.

## 8. Manter o conteúdo em português e inglês

O site possui uma funcionalidade de troca de idioma. Se o trecho que você estiver editando usar atributos `data-pt` e `data-en`, mantenha os dois idiomas no mesmo elemento.

Exemplo:

```html
<p data-pt="Bem-vindo ao meu site."
   data-en="Welcome to my website.">
</p>
```

Nesse padrão, o JavaScript usa os atributos para mostrar o idioma selecionado. Portanto, ao criar ou alterar um texto bilíngue, preencha as duas versões.

**Importante:** nem todo elemento do site necessariamente usa esse padrão. Antes de copiar o exemplo, observe como os textos próximos estão escritos e siga o mesmo modelo. Não remova atributos `data-pt`, `data-en` ou outros atributos existentes sem saber para que servem.

## 9. Alterar cores, fontes e aparência

Abra `css/style.css`. Você encontrará regras que controlam a aparência do site.

Uma regra CSS costuma ter esta forma:

```css
p {
  font-size: 16px;
  line-height: 1.6;
}
```

- `font-size`: tamanho da fonte.
- `line-height`: distância entre linhas.
- `color`: cor do texto.
- `background-color`: cor de fundo.
- `margin`: espaço externo.
- `padding`: espaço interno.

Altere uma propriedade por vez e confira o resultado no navegador. O CSS pode ter regras mais específicas; se uma mudança não produzir efeito, procure outras regras que também se apliquem ao mesmo elemento.

## 10. Cuidados ao editar

- Faça uma cópia de segurança antes de mudanças grandes.
- Altere uma coisa por vez e teste no navegador.
- Não apague arquivos ou trechos de código só porque parecem não ter conteúdo visível.
- Ao criar uma página, atualize o menu em todas as páginas.
- Confira se os caminhos dos links e PDFs estão corretos.
- Teste a versão em português e em inglês.
- Depois de publicar no GitHub Pages, abra o site publicado e teste novamente os links.

## 11. Se algo não funcionar

- **A nova página não abre:** confira se o nome no `href` é idêntico ao nome do arquivo.
- **O PDF não abre:** confira se o arquivo está na pasta indicada e se o caminho está correto.
- **A imagem não aparece:** confira o nome, a extensão e o caminho da imagem.
- **O menu não mostra a nova aba em todas as páginas:** confira se você atualizou a navegação em todos os arquivos HTML.
- **A troca de idioma deixou de funcionar:** confira se os atributos e a estrutura usados pelo JavaScript foram preservados.

Se uma alteração causar um problema difícil de localizar, use `Ctrl + Z` para desfazer imediatamente ou restaure a cópia de segurança.
