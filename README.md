# ATS Friendly — Gerador de Currículo

> Preencha seus dados, acompanhe a pré-visualização em tempo real e gere um currículo simples para sistemas de triagem.

[![Acessar o app](https://img.shields.io/badge/Acessar_o_app-ATS_Fácil-1F2937?style=for-the-badge&logoColor=white)](https://atsfacil.lovable.app/)
[![Feito com Lovable](https://img.shields.io/badge/Protótipo-Lovable-8B5CF6?style=for-the-badge)](https://lovable.dev/projects/d35e2a34-9680-41db-bf3b-67d85ca8ff9a)

## Sobre o projeto

O **ATS Friendly** é um gerador de currículos pensado para quem precisa criar rapidamente um documento profissional, legível e compatível com sistemas ATS (*Applicant Tracking System*). Esses sistemas são usados por empresas para organizar candidaturas e localizar informações importantes antes da análise humana.

A aplicação reúne formulário e pré-visualização na mesma tela. Conforme o usuário preenche seus dados, o currículo é atualizado em tempo real em uma estrutura de coluna única, com títulos padronizados, tipografia simples e sem elementos gráficos que prejudiquem a leitura automatizada.

### O que o app faz

- reúne nome, e-mail, telefone, LinkedIn e localização;
- permite escrever um resumo profissional;
- adiciona ou remove experiências profissionais dinamicamente;
- adiciona ou remove formações acadêmicas;
- organiza habilidades e idiomas;
- atualiza a pré-visualização enquanto o usuário digita;
- adapta a interface para celular e desktop;
- gera uma versão pronta para impressão ou exportação em PDF;
- mantém o currículo final em uma única coluna, com texto selecionável.

> **Escopo atual:** o projeto é um protótipo front-end. Os dados ficam somente durante o uso no navegador e não são enviados para um servidor.

## Demonstração

Acesse o projeto publicado: **[atsfacil.lovable.app](https://atsfacil.lovable.app/)**

Fluxo disponível no protótipo:

1. Preenchimento dos dados pessoais.
2. Inclusão do resumo profissional.
3. Cadastro de experiências e formações.
4. Inclusão de habilidades e idiomas.
5. Atualização automática da pré-visualização.
6. Exportação do currículo pelo botão “Baixar PDF”.

## Boas práticas ATS adotadas

- currículo em coluna única;
- títulos de seção escritos por extenso;
- ausência de tabelas para estruturar o conteúdo;
- ausência de imagens e ícones no corpo do currículo;
- fontes comuns e legíveis;
- informações essenciais fora de cabeçalhos e rodapés;
- ordem previsível: contato, resumo, experiência, formação, habilidades e idiomas;
- PDF com texto selecionável por meio da impressão do navegador.

## Tecnologias e arquivos

O protótipo original foi solicitado ao Lovable como uma aplicação em React com Tailwind CSS. A versão preservada neste diretório foi organizada sem dependências externas, usando HTML, CSS e JavaScript, para facilitar a execução e o estudo no repositório da DIO.

- `index.html`: formulário, pré-visualização e modelos dos campos dinâmicos;
- `styles.css`: interface responsiva e regras específicas para impressão em A4;
- `script.js`: atualização em tempo real, adição e remoção de itens e exportação;
- `PROMPT_FINAL.md`: prompt completo usado para orientar a criação no Lovable.

Para executar, basta abrir `index.html` no navegador ou usar um servidor estático local.

## Interações com IA

O projeto começou a partir de uma aula da DIO sobre prompts, continuação e entrega de projetos. Como o material disponível mostrava principalmente o player do curso e o menu lateral, a solução foi transformar os requisitos conhecidos do desafio em um único prompt detalhado para o Lovable.

A interação com IA foi organizada em três decisões:

1. definir claramente o objetivo do produto e o significado de um currículo ATS friendly;
2. especificar todos os campos, comportamentos e critérios técnicos antes da geração;
3. concentrar o contexto em um único prompt para reduzir o consumo de tokens e créditos do plano gratuito.

### O desafio dos tokens limitados

Um dos principais aprendizados foi que prompts fragmentados podem consumir rapidamente os créditos gratuitos do Lovable. Por isso, o prompt final reúne objetivo, estrutura da página, validações, comportamento responsivo, geração de PDF e boas práticas ATS em uma única solicitação.

Depois da primeira geração, a estratégia recomendada é fazer apenas correções pequenas e objetivas, como “adicione validação ao campo de e-mail”, sem reenviar toda a especificação.

## Prompt final

O prompt integral e pronto para reutilização está disponível em **[PROMPT_FINAL.md](PROMPT_FINAL.md)**.

Ele solicita:

- aplicação web em React com Tailwind CSS;
- formulário controlado e validação básica;
- listas dinâmicas para experiências, formações e idiomas;
- pré-visualização em tempo real;
- layout de currículo compatível com ATS;
- exportação em PDF com texto selecionável;
- interface responsiva, neutra e profissional.

## Reflexão sobre o processo

### O que funcionou bem?

Enviar uma especificação completa desde o início reduziu a necessidade de várias rodadas no Lovable. Separar o prompt em objetivo, estrutura, requisitos técnicos e boas práticas ajudou a IA a entender tanto a aparência quanto o comportamento esperado.

### Qual foi o maior desafio?

O limite de tokens e créditos do plano gratuito exigiu planejamento. A geração do PDF também foi identificada como a parte mais sensível, porque precisa preservar texto selecionável e uma estrutura simples para não prejudicar a leitura por ATS.

### O que aprendi sobre conversar com IAs?

Aprendi que detalhar critérios verificáveis economiza interações. Informar os campos, a ordem das seções, o comportamento responsivo, as restrições do PDF e até o que não deve ser usado produz um resultado mais consistente do que pedidos genéricos.

## Próximos passos

- persistir os dados localmente no navegador;
- permitir reorganizar experiências e formações;
- adicionar modelos visuais que mantenham compatibilidade com ATS;
- melhorar a validação de telefone e LinkedIn;
- testar o PDF em diferentes navegadores;
- realizar testes de acessibilidade e navegação por teclado;
- avaliar o currículo gerado com diferentes plataformas de recrutamento.

## Autor

Projeto desenvolvido por **Gabhriel Fiore** como desafio de bootcamp da **DIO**.
