# VK — Violão com Kaio

Site institucional e painel administrativo para a escola de violão VK, em Nova Maringá — MT.

## Tecnologias

- React + TypeScript + Vite
- Supabase Auth e PostgreSQL
- Row Level Security (RLS) para separar dados públicos e administrativos

## Rodar localmente

1. Instale Node.js 20 ou superior.
2. Clone este repositório.
3. Execute `npm install`.
4. Copie `.env.example` para `.env` e preencha as variáveis do Supabase.
5. Execute `npm run dev`.

## Configurar banco e primeiro administrador

1. Crie um projeto Supabase.
2. No SQL Editor, execute todo o conteúdo de `supabase/schema.sql`.
3. Em Authentication > Users, crie manualmente o usuário administrativo com seu próprio e-mail e uma senha forte.
4. Copie o UUID desse usuário.
5. No SQL Editor, execute: `insert into public.admin_users (user_id) values ('UUID-DO-SEU-USUARIO');`, substituindo pelo UUID real.
6. Em Project Settings > API, copie a Project URL e a chave pública anon (publishable/anon) para o arquivo `.env`.
7. Não habilite cadastro público de usuários. O administrador deve ser criado pelo painel seguro do Supabase.
8. Rode `npm run build` para validar e publique o projeto em um serviço de hospedagem compatível com Vite.

## Segurança

- O site público pode inserir somente pedidos de contato na tabela `leads`; não pode listar ou ler leads.
- Alunos, agenda, professores, pagamentos e configurações administrativas exigem sessão autenticada e registro em `admin_users`.
- As regras RLS do banco são a proteção real. Esconder o link administrativo não é uma medida de segurança.
- Use somente a chave pública anon/publishable no frontend. Nunca use `service_role`, senha ou segredo administrativo no navegador.
- Desative signups públicos no Supabase Auth.

## Antes de divulgar

- Confirmar telefone/WhatsApp oficial e configurar o contato.
- Confirmar endereço exato da escola e horários.
- Informar preços e planos reais quando definidos.
- Adicionar fotos autorizadas e informações verdadeiras do professor.
- Testar envio do formulário, login, políticas RLS e experiência em celular.

## Observações desta primeira entrega

O formulário e o painel dependem de um projeto Supabase configurado. O site não inventa preço, endereço, telefone, biografia, depoimentos ou credenciais. O painel já apresenta resumo, lista de alunos, interessados, agenda e mensalidades; os cadastros avançados de agenda e financeiro podem ser ampliados na próxima etapa.