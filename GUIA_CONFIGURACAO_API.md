# Guia de Configuração - API Alpha Vantage e Variáveis de Ambiente (.env)

Bem-vindo(a) ao desafio técnico! Este dashboard integra-se com a API de mercado financeiro **Alpha Vantage** para exibir dados globais de commodities e ações em tempo real.

Para que a aplicação funcione corretamente no seu ambiente local, é imprescindível seguir as instruções de configuração de ambiente abaixo.

---

## 🔧 Passo 1: Configurando as Variáveis de Ambiente (`.env`)

A aplicação utiliza o Next.js e depende de algumas variáveis de ambiente para realizar integrações externas e conectar-se à API Base.

1. Na raiz do projeto, localize o arquivo chamado `.env.example`.
2. Faça uma cópia deste arquivo e renomeie-a para `.env.local` (ou simplesmente `.env`).
   - *Nota:* O arquivo `.env.local` não subirá no commit pois já está ignorado no `.gitignore`.
3. Certifique-se de que o seu novo `.env.local` possui os mesmos valores base de configuração:

```env
NEXT_PUBLIC_API_URL=https://www.alphavantage.co/query
NEXT_PUBLIC_VERSION=1.0.0

# As variáveis abaixo são utilizadas nativamente pelo NextAuth para gerenciar sessões e Logins Sociais.
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=REDACTED_NEXTAUTH_SECRET
GOOGLE_CLIENT_ID=REDACTED_GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET=REDACTED_GOOGLE_CLIENT_SECRET
GITHUB_CLIENT_ID=REDACTED_GITHUB_CLIENT_ID
GITHUB_CLIENT_SECRET=REDACTED_GITHUB_CLIENT_SECRET
```

**Importante:** A principal URL de consumo é `NEXT_PUBLIC_API_URL`. Nenhuma requisição a serviços do Alpha Vantage deve ter URIs "hardcoded", devendo sempre passar pela variável de ambiente.

---

## 🔑 Passo 2: Obtendo uma API Key da Alpha Vantage

Toda requisição feita ao servidor do Alpha Vantage exige o envio de um token de desenvolvedor (`apikey`), sem o qual, a API retornará erros 401 ou JSONs declarando acesso bloqueado.

**Como adquirir a chave gratuitamente:**
1. Acesse o site oficial: [Alpha Vantage - Obter API Key Livre](https://www.alphavantage.co/support/#api-key)
2. Preencha o pequeno formulário com o seu perfil principal (Estudante/Desenvolvedor/Software Engineer) e email.
3. No momento que clicar em "GET FREE API KEY", uma chave alfanumérica será gerada na tela. **Guarde essa string**.

---

## 📈 Passo 3: Injetando a API Key no Dashboard de Teste

Diferente da Base URL (que fica nas .env), a API Key é tratada localmente diretamente pelo input do usuário para simular um dashboard multi-inquilinos (multi-tenant) no cenário do teste.

1. Inicialize a aplicação (ex. `yarn dev` ou `npm run dev`).
2. Acesse a Landing Page (Dashboard).
3. Procure pelo `Card de Configuração da API Key` (provavelmente destacado perto dos gráficos ou topo da listagem).
4. Insira sua chave (a que foi gerada no passo anterior) e clique em Salvar.
5. Os dados em tempo real sobre cotações (`Wheat`, `Corn`, `USD`, etc) tentarão fazer buscas reais nos serviços da corretora Alpha!

> **⚠️ Atenção às Limitações do Plano Gratuito (Standard Tier):** 
> - A API gratuita da Alpha Vantage permite o limite de até **25 requisições por dia**.
> - Se a cota acabar antes das suas correções voltarem a funcionar nos testes de verificação, crie outra chave sobressalente com os portais do Alpha Vantage.
> - Alguns endpoints podem não responder em finais de semana, mas os testes desta aplicação e os retornos de erros das requisições são programados para lidar de forma legível.

Boa sorte no Debug e no desafio! Caso enfrente telas em branco/retornos undefined, verifique primeiro a integridade dos atributos de "Error Message" expostos na aba "Network".
