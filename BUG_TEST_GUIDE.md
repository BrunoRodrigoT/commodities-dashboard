# Teste de Correção de Bugs e Melhorias - Guia do Avaliador

Este documento serve como **Guia para o Avaliador/Recrutador** acompanhar o teste de correção de bugs passado para o candidato (Desenvolvedor JR).

O objetivo do teste é avaliar a capacidade do candidato em:
1. Realizar debug e identificar o fluxo de dados em componentes React (React-Query, gerenciamento de estado e props).
2. Compreender a comunicação e passagem de props entre componentes (tipagens, renderização condicional).
3. Interpretar configurações de bibliotecas externas (ex. Recharts).
4. Propor e implementar melhorias de código (Clean Code, componentização, tratamento de erros, etc).

---

## 🐞 Bugs Inseridos Intencionalmente

Aqui estão documentados os 4 bugs introduzidos no sistema e a solução esperada para cada um:

### Bug 1: Filtro de Período Não Atualiza os Dados 
**Localização:** `src/app/(landing)/components/DataListProvider/index.tsx`  
**Problema:** O candidato notará que, ao trocar o período de consulta no select (Anual, Mensal, Trimestral), o gráfico e a tabela não mudam os dados. Os dados antigos não dão re-fetch porque as dependências não constam na `queryKey`.  
**Solução Esperada:** Adicionar variação do `watch("interval")` e `apiKey` no array de dependências (`queryKey`) no hook `useQueries` do `react-query`.
```tsx
// Errada:
queryKey: ["wheat"],

// Correta:
queryKey: ["wheat", watch("interval"), apiKey],
```

### Bug 2: Cards de Cotação Exibindo Valores Vazios / Indefinidos
**Localização:** `src/app/(landing)/components/Quotes/index.tsx`  
**Problema:** Os três cards na área de cotação estão recebendo propriedades indefinidas e não estão injetando dados visualmente para o `CommoditsCard`. Isso ocorre pois os objetos foram acessados usando uma chave (key) incorreta na resposta da API (`"Global_Quote"` no lugar de `"Global Quote"`).  
**Solução Esperada:** Identificar o modelo de resposta da API no console e corrigir o repasse das props para o nome exato retornado.
```tsx
// Errada:
data={wheatQuote.data?.["Global_Quote"] || {}}

// Correta:
data={wheatQuote.data?.["Global Quote"] || {}}
```

### Bug 3: Toasts de Erro Não Estão Aparecendo na API
**Localização:** `src/app/(landing)/components/Quotes/index.tsx` (e pode ser no `DataListProvider` também de forma análoga)  
**Problema:** Ao usar uma API Key inválida e disparar erro pela API da Alpha Vantage, os toasts com notificação "error" não surgem. O bug está no apontamento incorreto do JSON (foi digitado `ErrorMessage` ao invés da sintaxe exata da API `Error Message`).  
**Solução Esperada:** Encontrar o bloco useEffect e corrigir para o JSON path correto retornado por essa API Open Source.
```tsx
// Errado:
if ((data as never)["ErrorMessage"]) { ...

// Correto:
if ((data as never)["Error Message"]) { ...
```

### Bug 4: Gráfico LineChart não renderiza os eixos ou os dados corrompem (Eixo X Quebrado)
**Localização:** `src/app/(landing)/components/LineDashboard/index.tsx`  
**Problema:** O gráfico (`LineChart` do Recharts) pode exibir os dados achatados ou sumir pois a propriedade de layout está invertida (`layout="vertical"`) e o `x` perdeu o rastreio da property associada aos pontos (`dataKey: "date"`).  
**Solução Esperada:** O candidato deverá ler a prop do `LineChart` e perceber a inconsistência visual e restaurar a property.
```tsx
```tsx
// Errado:
layout="vertical"
x={{ }}

// Correto:
layout="horizontal"
x={{ dataKey: "date" }}
```

### Bug 5: Paginação Ocultando o Primeiro Item e Eliminando a Última Página
**Localização:** `src/hooks/usePagination.ts`  
**Problema:** O candidato vai perceber que ao acessar a tabela, a linha 1 dos dados esperados sempre foi pulada (índice 0 não é lido) ou que a última página quebra. O multiplicador de índice da paginação está errado, pois em vez de ler do índice `(currentPage - 1) * items`, ele foi alterado para iniciar da `currentPage`.  
**Solução Esperada:** Corrigir a lógica matemática do `startItem`.
```tsx
// Errado:
const startIndex: number = (currentPage) * itemsPerPage;

// Correto:
const startIndex: number = (currentPage - 1) * itemsPerPage;
```

### Bug 6: React Hook Form - Salvamento de API Key Falhando
**Localização:** `src/app/(landing)/components/ApiKeyCard/index.tsx`  
**Problema:** Ao inserir uma API Key no formulário e tentar salvar, não dá nenhum erro na tela, mas a chave nunca é guardada no local storage (Zustand persiste vaza) e as requisições continuam batendo sem a key. Isso ocorre pois o `name` do Input não cruza com o nome recebido no `onSubmit`.  
**Solução Esperada:** Alterar a property `name` para bater com a interface correta.
```tsx
// Errado:
<Input name="api_key" ... />

// Correto:
<Input name="apiKey" ... />
```

### Bug 7: Chamada de API para Commodities com Payload Inválido
**Localização:** `src/services/commodities.service.ts`  
**Problema:** O candidato vai reparar que a chamada de commodities (Trigo/Milho) retorna na Network tab a mensagem "Invalid API Key" ou equivalente. Isso ocorre porque o objeto de `params` repassado para o Axios manda a chave de query errada (o Alpha Vantage espera `apikey=` na URL, mas foi mudado para `api_key=`).  
**Solução Esperada:** Ajustar a chave na serialização do proxy/axios.
```ts
// Errada (em params):
api_key: apiKey

// Correta:
apikey: apiKey
```

---

## ✅ Critérios de Aceitação

Para considerar que o teste do candidato JR foi bem-sucedido, avalie os seguintes critérios:

1. **Correção dos 7 Bugs (Obrigatório):**
   - Os dados do gráfico atualizam na mudança do filtro do "Período".
   - Os 3 cards das cotações (Trigo, Milho e Dólar) exibem os valores numéricos em tela e não ficam apenas em loading contínuo ou nulos.
   - O gráfico `Evolução dos Preços` funciona renderizando corretamente os dois eixos (X para datas e Y para valor).
   - Ao estourar o limite de créditos do uso da API gratuita ou colocar uma key incorreta, o aplicativo dispara um aviso (Toast de Erro) correspondente na tela.
   - A tabela histórica divide perfeitamente as visualizações de linha considerando índice-zero na sua página 1.
   - O salvamento e deleção da "API Key" via Input persiste a key e faz a aplicação re-acionar a busca (fetch).

2. **Habilidade de Resolução (Pontos Opcionais de Avaliação):**
   - **Debug System:** O Candidato observou o objeto no console log ou aba Network para notar a inconsistência das chaves?
   - **Isolamento do Problema:** O Candidato perdeu muito tempo lendo o código que não estava com problema ou soube focar a investigação nos hooks de comunicação/Estado?

---

## 🚀 Desafios Extras / Possibilidades de Melhorias (Para o JR Propor)

Se o candidato tiver tempo e mostrar maturidade técnica, pode ser questionado para implementar algumas refatorações que demonstrem código limpo:

1. **Ajuste de Tipagens `never` e `any`:** 
   O código das listagens ainda usa `(data as never)["Error Message"]` e cast de `<any>`. O JR pode ser desafiado a tipar estaticamente e definir as Interfaces/Tipos (`type FetchResponse = NavbarProps, etc...`).

2. **Redução de Código Repetitivo (DRY):**
   No componente `Quotes`, a chamada do `Toast` repete logica em um `forEach`. O Candidato pode abstrair isso criando um middleware na Service do axios para tratar os toasts no Interceptor ou extrair a rotina em um Helper, evitando ter isso espalhado em 2 lugares (DataListProvider e Quotes).

3. **Validação e UX de Feedback:** 
   Exibição clara de limites do plano da API Alpha Vantage. Ao invés de exibir apenas o warning vindo cru da API, tratar num modal com a mensagem amigável para o usuário. 

4. **Remoção ou Inserção Segura do Recharts Props:**
   Melhorar a forma como as Properties de charts aceitam overrides, além de padronizar cores no Tailwind Settings em vez de hardcoded `#4ade80`.
