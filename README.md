# Biblioteca Digital

A Biblioteca Digital é um projeto acadêmico desenvolvido para organizar e gerenciar uma coleção pessoal de mangás.

O sistema permite visualizar os volumes cadastrados, consultar informações, acompanhar empréstimos e devoluções e registrar reservas.

## Funcionalidades

- Visualização dos mangás cadastrados.
- Exibição das capas dos volumes.
- Pesquisa por título ou autor.
- Filtro por disponibilidade e gênero.
- Consulta aos detalhes de cada volume.
- Cadastro e exclusão de mangás.
- Registro de empréstimos e devoluções.
- Consulta assíncrona da disponibilidade dos volumes.
- Sistema de reservas com validação de dados.
- Painel de atividades recentes.
- Indicadores de volumes cadastrados, disponíveis, emprestados e títulos diferentes.
- Alternância entre tema claro e escuro.
- Salvamento automático dos mangás no navegador.
- Interface responsiva para diferentes tamanhos de tela.
- Efeitos de interação nos cards e indicadores de foco para navegação por teclado.

## Tecnologias utilizadas

- React
- JavaScript
- Tailwind CSS
- Vite
- HTML
- shadcn/ui

## Como executar o projeto

1. Clone este repositório:

   ```bash
   git clone https://github.com/juliousS/biblioteca-digital.git
   ```

2. Entre na pasta do projeto:

   ```bash
   cd biblioteca-digital
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Acesse o endereço indicado no terminal.

## Armazenamento

Os dados dos mangás e seus respectivos status são armazenados no navegador utilizando o `localStorage`, permitindo que as informações permaneçam salvas após atualizar a página.

As reservas e as atividades recentes são mantidas no estado da aplicação durante a execução.

## Consulta assíncrona de disponibilidade

A consulta de disponibilidade utiliza `Promise` e `setTimeout` para simular uma operação assíncrona.

Ao solicitar a consulta, o sistema apresenta um estado de carregamento e, após um intervalo de tempo, informa se o volume está disponível ou emprestado.

### Código síncrono, microtasks e macrotasks

O JavaScript executa o código síncrono primeiro, seguindo a ordem de execução da pilha de chamadas (*Call Stack*).

No sistema, o `setTimeout` agenda uma função para ser executada posteriormente. Essa função é uma macrotask, processada pela fila de tarefas.

Quando o `resolve()` é executado, a continuação da Promise, registrada pelo `.then()`, é colocada na fila de microtasks.

As microtasks são processadas após o término da execução atual e antes da próxima macrotask.

Dessa forma, o sistema demonstra o funcionamento da execução assíncrona no JavaScript.

## Padrão Observer e Event Bus

O projeto utiliza o padrão Observer por meio de um Event Bus, responsável por comunicar acontecimentos entre diferentes partes da aplicação.

Quando uma ação acontece, a função `emit()` dispara um evento. Os componentes interessados nesse evento são registrados por meio de `subscribe()` e recebem a notificação.

As ações monitoradas são:

- Cadastro de mangá.
- Empréstimo de volume.
- Devolução de volume.
- Exclusão de volume.
- Registro de reserva.

O `useEffect` realiza as inscrições nos eventos e também executa a limpeza das inscrições anteriores, evitando duplicações.

### Fluxo de funcionamento

```text
        Ação na aplicação
                |
                v
          Função emit()
                |
                v
             Event Bus
                |
                v
       Funções subscribe()
                |
                v
       Painel de atividades
                |
                v
       Registro da atividade
```

## Autor

**Julio César Simões**

Projeto acadêmico — Biblioteca Digital.
