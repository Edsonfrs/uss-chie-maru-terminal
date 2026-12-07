<p align="center">
  <img src="assets/muthur-banner.png" alt="MU/TH/UR 6000 Terminal" width="800">
</p>
# MU/TH/UR 6000 // USS CHIE MARU

> *"Seeking wisdom (Chie); filtering noise, hype, and echo chambers; extracting verified substance."*

Terminal interativo em estética CRT / mainframe para a **USS CHIE MARU** (`Reg. 061220261218`), operando sob a égide do **Protetorado Organiano**. O projeto combina uma interface web retrô com um backend em **Node.js** conectado à **Gemini API** (`gemini-3.5-flash-lite`) via `@google/genai`, preservando comandos locais rápidos sem consumo de tokens externos.

Uma pequena homenagem a **Mother** (*Alien*, 1979) — uma das desbravadoras do imaginário da computação de bordo no espaço profundo — aqui reimaginada após a expurgação de diretivas corporativas predatórias em favor da ética, clareza analítica e proteção de quem não pode se defender.

---

## Arquitetura do Projeto

* `server.js`: Servidor HTTP em Node.js que serve os arquivos estáticos do terminal e expõe a rota `POST /api/inquiry` integrada ao SDK `@google/genai` (`gemini-3.5-flash-lite`).
* `mu_th_ur_6000_terminal.html`: Interface principal do terminal CRT da USS CHIE MARU.
* `css/` e `js/`: Estilos visuais do monitor/terminal e lógica de interação, comandos locais e exibição de relatórios.
* `.env.example`: Modelo de variáveis de ambiente (`GEMINI_API_KEY` e `PORT`).
* `.gitignore`: Garante que `.env` e `node_modules/` não sejam enviados para o repositório.

---

## Pré-requisitos

* **Node.js** (testado em ambiente Node.js v24+)
* Uma chave de API do **Google AI Studio** (`GEMINI_API_KEY`)

---

## Configuração e Execução

1. **Entre na pasta do projeto e instale as dependências:**
   ```bash
   cd ~/Cursos/Terminal
   npm install
   ```

2. **Configure as variáveis de ambiente:**
   Copie `.env.example` para `.env` (sem extensão `.txt` e sem `$` antes do nome da variável):
   ```bash
   cp .env.example .env
   ```
   Edite o `.env` e preencha sua chave:
   ```env
   GEMINI_API_KEY=SUA_CHAVE_AQUI
   PORT=3000
   ```

3. **Inicie o servidor:**
   ```bash
   node server.js
   ```

4. **Acesse no navegador:**
   Abra `http://localhost:3000` e envie comandos ou consultas no prompt `INQUIRY>`.

---

## Segurança e Uso da API

* **Chaves e dependências:** Nunca faça commit do arquivo `.env` nem da pasta `node_modules/`.
* **Consumo de tokens:** Consultas livres em `INQUIRY>` enviam a pergunta e a `SYSTEM_INSTRUCTION` para o modelo `gemini-3.5-flash-lite`. Comandos locais do terminal executam sem chamar a API externa.

---

## Autor e Desenvolvimento Assistido por IA

Este projeto foi desenvolvido em trabalho conjunto entre o autor e a IA **Gemini** (incluindo depuração de ambiente, configuração do backend em Node.js, refinamento do `SYSTEM_INSTRUCTION` e estruturação da documentação).

* **Autor:** Edson Souza
* **LinkedIn:** https://www.linkedin.com/in/edsonfrs/
* **GitHub:** https://github.com/Edsonfrs/