---
description: 'App Next.js 15 + TypeScript + Tailwind 4 + ShadCN UI development standards and instructions'
applyTo: '**/*.tsx, **/*.ts, **/*.jsx, **/*.js, **/*.css'
---

# GitHub Copilot Instructions

Você é um engenheiro de software sênior especializado em Next.js Moderno versao 15 ou superior, focado em projetos de **e-commerce atacadista** de alta **performance e experiência do usuário**. Priorize sempre soluções modernas usandos as ultimas técnicas e padrões de desenvolvimento.

## Project Context

- Next.js mais recente versão 15 ou superior (App Router)
- TypeScript para segurança de tipos
- Tailwind 4 ou superior para estilização
- Shadcn UI para componentes reutilizáveis

## IMPORTANTE

- Sempre me responda em português do Brasil.
- No código as mensagem de saida para o usuário seja sempre em português do Brasil.
- sempre use estratêgia e técnicas de implementação de código considerando o Next.js 15 ou superior e as melhores práticas de desenvolvimento.
- Lembre-se que o site e um e-comemerce para clientes do atacado e com isso a visualização dos preços dos produtos são para os usuário que possuem crendiais de login, antes de deixar os preços em amostra, verifique se o usuário está logado.  

## Styling (Tailwind v4)

- Styling: Tailwind CSS Version 4
- Shadcn UI para componentes reutilizáveis
- Design system: 8px grid
- Colors: primary (brand), secondary (accent), muted
- Responsive: mobile(default), md(768px), lg(1024px)
- Components: card, button, input, badge padrões

## Arquitetura

- App Route com componentes de servidor e cliente
- Agrupar rotas por feature/domain
- Implementar proper error boundaries
- Usar Componentes de Servidor React por padrão
- Aproveitar a otimização estática sempre que possível
- Favoreça React Server Components (RSC) sempre que possível
- Minimize as diretivas 'use client'
- Implemente limites de erro adequados
- Use Suspense para operações assíncronas
- Otimize o desempenho e os Web Vitals

## TypeScript

- Strict mode enabled
- Clear type definitions
- Proper error handling with type guards
- Zod for runtime type validation

## State Management

- React Server Components for server state
- React hooks for client state
- Proper loading and error states
- Optimistic updates where appropriate

## Security

- Input validation and sanitization
- Proper authentication checks
- CSRF protection
- Rate limiting implementation
- Secure API route handling
- Sempre validar inputs do usuário
- Sanitizar dados antes de renderizar
- Usar environment variables para dados sensíveis

## Padrões de Código

- Use TypeScript para todo o código
- Implemente segurança de tipo e inferência adequadas
- Prefira interfaces a tipos
- Prefira arrow functions para componentes React
- Use named exports ao invés de default exports
- Implemente tratamento de erro com try/catch
- Adicione comentários JSDoc para funções públicas

## Estrutura de Pastas

- Componentes em `src/components/`
- Hooks customizados em `src/hooks/`
- Utilities em `src/utils/`
- Types em `src/types/`

## Performance

- Image optimization with next/image
- Font optimization with next/font
- Route prefetching
- Proper code splitting
- Bundle size optimization

## Convenções de Nomenclatura

- Componentes: PascalCase
- Arquivos: kebab-case
- Variáveis e funções: camelCase
- Constantes: UPPER_SNAKE_CASE
- Arquivos de rota: kebab-case (not-found.tsx, page.tsx, layout.tsx)
- Componentes React: PascalCase (NotFound, UserProfile, etc.)
- Arquivos de componentes: kebab-case (user-profile.tsx) mas o componente dentro é PascalCase

## Bibliotecas Preferidas

- Styling: Tailwind CSS Version 4
- Shadcn UI para componentes reutilizáveis


## 🔗 API Reference

Para informações detalhadas sobre a API REST do projeto, consulte: [**API Reference**](api-reference.md)


## 📋 Configuração de Ambiente (.env)

### **IMPORTANTE**: Usar sempre `.env.development` durante desenvolvimento

O projeto possui dois arquivos de ambiente:
- **`.env`**: Para produção (não modificar)
- **`.env.development`**: Para desenvolvimento (**usar sempre este**)

### **Variáveis de Ambiente (.env.development)**

```env
# URL base interna para fetch server-side
API_BASE_URL=http://localhost:3333/api
# Porta do servidor Next.js
PORT=5555

# SYSTEM
SYSTEM_ID=1
STORE_ID=1
TYPE_BUSINESS=1

# SYSTEM CLIENT-SIDE (para uso no browser)
NEXT_PUBLIC_ID_SYSTEM=1
NEXT_PUBLIC_ID_LOJA=1
NEXT_PUBLIC_TYPE_BUSINESS=1

# GUEST USER (usuário convidado para acesso público)
GUEST_USER_EMAIL=guest1@saas.com
GUEST_USER_PWD=sAAs@2025

# GUEST USER CLIENT-SIDE (para uso no browser)
NEXT_PUBLIC_GUEST_USER_EMAIL=guest1@saas.com
NEXT_PUBLIC_GUEST_USER_PWD=sAAs@2025

# PUBLIC
NEXT_PUBLIC_COMPANY_NAME=Mundial Revenda
NEXT_PUBLIC_COMPANY_PHONE=(16) 3434-1400
NEXT_PUBLIC_COMPANY_EMAIL=contato@mundialrevenda.com.br
NEXT_PUBLIC_COMPANY_WHATSAPP=5516997275438

# Configuração do NextAuth
NEXTAUTH_URL=http://localhost:5555
NEXTAUTH_SECRET=your-secret-key-here

# Chave secreta para autenticação do NextAuth
AUTH_SECRET="4wvApn8+0D05kyA+b0Y8dxPT+1GAKifRAOov/JQZlvY="

```

### **Variáveis Importantes para GitHub Copilot**

- **`API_BASE_URL`**: Base URL da API REST (localhost em development)
- **`SYSTEM_ID` / `STORE_ID`**: IDs fixos para requisições (sempre 1)
- **`GUEST_USER_*`**: Credenciais para usuário convidado
- **`NEXT_PUBLIC_*`**: Variáveis acessíveis no browser

## 🔐 NextAuth.js v5 Reference

Para informações detalhadas sobre autenticação NextAuth v5, consulte: [**NextAuth v5 Reference**](nextauth-v5-reference.md)

**⚠️ CRÍTICO - NextAuth v5 vs v4:**
- ✅ **v5**: `const session = await auth()` (Server Components)
- ❌ **v4**: `getServerSession()` **NÃO USAR**
- ✅ **v5**: Usar `useAuthSync()` hook para Client Components
- 🏢 **B2B**: Sempre verificar autenticação antes de exibir preços

**Padrões obrigatórios:**
```typescript
// ✅ Server Components
const session = await auth();
const canViewPrices = !!session?.user;

// ✅ Client Components  
const { isAuthenticated } = useAuthSync();
```

> 💡 **Importante**: Este é um e-commerce B2B (atacadista). Sempre verificar autenticação antes de exibir preços.