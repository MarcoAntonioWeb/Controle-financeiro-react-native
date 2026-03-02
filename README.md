# Controle Financeiro - Apoio ao Microempreendedor (Carangola - MG)

Este aplicativo foi desenvolvido como uma solução tecnológica simplificada para microempreendedores locais que realizam o controle de vendas, estoque e fluxo de caixa de forma manual. O objetivo é melhorar a organização financeira e auxiliar na tomada de decisão estratégica, substituindo cadernos e planilhas por uma interface intuitiva e automatizada.

## 🚀 Funcionalidades

- **Dashboard Financeiro**: Visão geral de entradas, saídas e saldo líquido.
- **Alertas de Estoque**: Identificação automática de produtos com baixo nível de estoque.
- **Registro de Vendas**: Lançamento rápido de vendas com atualização automática do inventário.
- **Gestão de Produtos**: Cadastro, edição e controle de preços e quantidades.
- **Fluxo de Caixa**: Registro de transações extras (despesas fixas, aportes, etc).

## 📱 Interface do Usuário (UX Design)

O aplicativo foi projetado com foco na usabilidade (UX), utilizando componentes claros, cores intuitivas (Verde para lucros, Vermelho para gastos) e navegação simplificada.

<div align="center">
  <img src="./screenshots/dashboard.png" width="200" alt="Dashboard" />
  <img src="./screenshots/sales.png" width="200" alt="Vendas" />
  <img src="./screenshots/inventory.png" width="200" alt="Estoque" />
  <img src="./screenshots/transactions.png" width="200" alt="Fluxo" />
</div>

## 🛠️ Tecnologias Utilizadas

- **React Native (JSX)**
- **Expo SDK 55**
- **React Native Paper** (Interface Material Design)
- **Lucide Icons** (Ícones modernos)
- **Context API** (Banco de dados mocado em memória)

## 📋 Pré-requisitos

Antes de rodar o projeto em outra máquina, você precisará de:

1.  **Node.js** (Versão 18 ou superior recomendada)
2.  **Gerenciador de pacotes** (npm ou yarn)
3.  **Expo Go** (Opcional - para testar no celular físico)

## ⚙️ Como Configurar e Rodar

Siga estes passos para reutilizar o projeto:

1.  **Instalar as Dependências**:
    Na pasta raiz do projeto, execute o comando para instalar todos os pacotes necessários:
    ```powershell
    npm install --legacy-peer-deps
    ```
    *Nota: O uso de `--legacy-peer-deps` é recomendado para garantir a compatibilidade entre as versões do React 19 e as dependências do Expo.*

2.  **Iniciar o Servidor de Desenvolvimento**:
    Para rodar o projeto, utilize o comando:
    ```powershell
    npx expo start
    ```

3.  **Visualizar o Aplicativo**:
    - **No Navegador (Web)**: Pressione `w` no terminal ou acesse `http://localhost:8081`.
    - **No Celular (Android/iOS)**: Abra o app **Expo Go** no seu celular e escaneie o QR Code que aparecer no terminal.

## ⚠️ Soluções de Problemas Comuns (Windows)

Caso encontre o erro **500 (Internal Server Error)** ou tela branca na Web:

- **Limpar o Cache**: Rode `npx expo start --web --clear`.
- **Incompatibilidade de Versões**: Certifique-se de que o `react` e `react-dom` estão na mesma versão (atualmente configurados para `19.2.0`).
- **SVG na Web**: O projeto requer `react-native-svg` para renderizar os ícones. Caso não apareçam, rode `npm install react-native-svg`.

## 📂 Estrutura de Pastas

- `/src/context`: Contém o banco de dados mocado e lógica de negócio.
- `/src/screens`: Contém todas as telas do aplicativo.
- `/src/theme`: Configurações de cores e estilos globais.
- `App.js`: Ponto de entrada e sistema de navegação.

---
*Projeto desenvolvido por discentes da Universidade Estácio de Sá para a comunidade de Carangola - MG.*
