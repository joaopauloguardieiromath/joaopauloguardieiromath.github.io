# Site acadêmico — João Paulo Guardieiro

## Visualizar localmente
1. Instale o Visual Studio Code.
2. Abra esta pasta no VS Code.
3. Instale a extensão **Live Server**.
4. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.

## Adicionar fotografia e logotipo
Copie os arquivos para `assets/images/`:
- Fotografia: `foto-perfil.jpg` (proporção recomendada 4:3).
- Logotipo: `logo-ufma.png` (PNG transparente, de preferência).

O HTML já aponta para esses nomes. A fotografia aparece na página inicial; o logotipo aparece no cabeçalho e é usado como favicon. Enquanto os arquivos não forem adicionados, os espaços de imagem ficam ocultos.

## Adicionar PDFs
1. Copie o PDF para `materiais/pdfs/`, usando nome simples, por exemplo `algebra-linear-notas.pdf`.
2. Abra `materiais/index.html`.
3. Dentro de `<ul id="materials-list">`, adicione, por exemplo:
   `<li><a href="pdfs/algebra-linear-notas.pdf">Notas de Álgebra Linear (PDF)</a> — Álgebra Linear, 2026/1.</li>`
4. Salve e teste localmente.

## Atualizar o GitHub Pages
1. Crie um repositório público no GitHub.
2. Envie o conteúdo desta pasta para a raiz do repositório.
3. Em **Settings → Pages**, escolha **Deploy from a branch**, selecione `main` e `/ (root)`.
4. Salve. O GitHub Pages publicará o site.
5. Para futuras atualizações, edite os arquivos localmente e envie os commits ao GitHub (pelo VS Code ou pelo site).

## Observações
- O site é estático: não exige servidor próprio nem banco de dados.
- Tudo que for publicado no repositório público poderá ser acessado por qualquer pessoa.
- Antes de publicar, confira dados bibliográficos, links e textos em ambos os idiomas.
- Adicione sua fotografia e o logotipo oficiais antes da publicação definitiva.
