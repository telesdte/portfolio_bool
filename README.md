# Bool Technology - versão estática

Projeto convertido de PHP para HTML, CSS e JavaScript puro.

## Arquivos principais

- `index.html`: estrutura da página.
- `styles.css`: estilos visuais preservados do projeto original.
- `script.js`: interações da página, rolagem suave, botão "Leia mais" e envio estático do formulário.
- `img/`: imagens do site.
- `video/`: vídeo usado no banner inicial.

## Observação sobre o formulário

Como a versão não usa PHP nem banco de dados, o formulário não envia dados para um servidor. Ao enviar, ele valida os campos, mostra uma mensagem de sucesso e salva uma cópia temporária no `localStorage` do navegador.
