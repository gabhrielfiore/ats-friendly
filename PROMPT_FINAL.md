# Prompt final — Gerador de Currículo ATS Friendly

Este foi o prompt consolidado para orientar a criação do projeto no Lovable. A especificação foi concentrada em uma única mensagem para reduzir o consumo de tokens e créditos do plano gratuito.

```text
Crie um gerador de currículos ATS Friendly, uma aplicação web em React com Tailwind CSS.

OBJETIVO
Permitir que o usuário preencha um formulário e gere um currículo em formato
otimizado para sistemas ATS (Applicant Tracking System) — ou seja, layout limpo,
sem tabelas, sem colunas múltiplas, sem ícones/imagens no corpo do texto,
usando apenas fontes padrão e hierarquia clara de títulos.

ESTRUTURA DA PÁGINA
1. Formulário (lado esquerdo ou em cima, responsivo):
   - Dados pessoais: nome completo, e-mail, telefone, LinkedIn, cidade/estado
   - Resumo profissional (textarea)
   - Experiência profissional (lista dinâmica: empresa, cargo, período, descrição das atividades) — permitir adicionar/remover itens
   - Formação acadêmica (lista dinâmica: instituição, curso, período)
   - Habilidades (tags ou lista separada por vírgula)
   - Idiomas (opcional, lista dinâmica)

2. Pré-visualização (lado direito ou embaixo):
   - Mostra o currículo em tempo real conforme o usuário digita
   - Layout em coluna única, fonte sans-serif simples (ex: Arial/Helvetica),
     títulos em negrito, sem elementos gráficos decorativos
   - Seções na ordem: Nome/Contato → Resumo → Experiência → Formação → Habilidades → Idiomas

3. Botão "Baixar PDF":
   - Gera o currículo em PDF mantendo o layout simples (texto selecionável,
     sem imagens, compatível com leitura por ATS)

REQUISITOS TÉCNICOS
- Formulário controlado com validação básica (campos obrigatórios: nome, e-mail, telefone)
- Estado gerenciado em React (useState ou similar)
- Dados armazenados temporariamente no navegador (não precisa de backend)
- Design responsivo (mobile e desktop)
- Paleta de cores neutra e profissional (tons de cinza, azul-marinho ou preto/branco)
- Tipografia legível, sem elementos que atrapalhem a leitura por robôs de triagem

BOAS PRÁTICAS ATS A SEGUIR
- Não usar tabelas HTML para estruturar o conteúdo do currículo
- Não usar caixas de texto sobrepostas ou colunas lado a lado no PDF final
- Usar títulos de seção padronizados (ex: "Experiência Profissional", não ícones substituindo texto)
- Evitar cabeçalhos/rodapés com informações essenciais (ATS pode não ler)

Comece criando a estrutura do formulário e a área de pré-visualização lado a lado.
```

## Estratégia para economizar tokens no Lovable

- enviar a especificação completa na primeira mensagem;
- evitar dividir requisitos relacionados em vários prompts;
- revisar o resultado antes de pedir alterações;
- solicitar mudanças pequenas e específicas depois da primeira geração;
- para problemas na exportação, pedir diretamente o uso de `jsPDF` ou `react-to-print`.
