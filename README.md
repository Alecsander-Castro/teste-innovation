# Teste Innovation

Este é o projeto **Teste Innovation**, uma aplicação construída com **Next.js**

---

## 💻 Tecnologias utilizadas

- Next.js (App Router)
- React
- Tailwind CSS
- Zustand (para gerenciamento de estado)
- React Query (para gerenciamento de dados assíncronos)
- Docker (para containerização da aplicação)

---

## 🚀 Como rodar a aplicação com Docker

1. **Construir a imagem Docker**

   Na raiz do projeto, execute:

   ```bash
   docker build -t teste-innovation .
   ```

   Isso vai criar uma imagem chamada `teste-innovation` contendo sua aplicação pronta para produção.

2. **Rodar o container**

   Depois de construir a imagem, execute:

   ```bash
   docker run -p 3000:3000 teste-innovation
   ```

   A aplicação ficará disponível em `http://localhost:3000`.

---

## 🛠️ Decisões técnicas

- **App Router do Next.js:** optei por utilizar o App Router para aproveitar recursos de Server Components, roteamento moderno e melhor organização das rotas.
- **Separação de responsabilidades:** o projeto mantém uma clara divisão entre:
  - **UI / componentes de apresentação:** componentes visuais que apenas exibem dados e recebem props.
  - **Regras de negócio / hooks / controllers:** lógica de estado, fetch de dados e manipulação de informações separadas da UI.

  Isso facilita manutenção, testes e escalabilidade do projeto.

---

## 📂 Estrutura do projeto

```
app/
  (public)/
    login/
      page.tsx
  (private)/
    products/
      page.tsx
components/
hooks/
store/
Dockerfile
package.json
...
```

---

## ⚡ Observações

- Certifique-se de ter o Docker instalado antes de rodar os comandos.
- Para desenvolvimento local com hot reload, considere rodar a aplicação diretamente com `npm run dev`.
- A aplicação já possui proteção de rotas privadas usando middleware e cookies de autenticação.

---

Feito com 💙 por Alecsander Castro
