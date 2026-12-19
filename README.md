# NEXUS

Ambiente desktop interativo e gerenciador de tarefas construído com **React**, **TypeScript**, **Vite** e **Framer Motion**, combinando estética *Liquid Glass / Mojave*, temas escuros e persistência local no navegador.

## ✨ Funcionalidades

- **Tela de bloqueio (`LockScreen`):** relógio em tempo real, gesto de arrastar para cima para desbloquear, blur dinâmico e seletor de países com monumentos (`Brasil`, `EUA`, `França`, `Japão`, `Egito` e `Inglaterra`).
- **Área de trabalho estilo OS:** barra superior, *Dock* flutuante, temas visuais (`Ocean`, `Aurora` e `Emerald`) e janelas arrastáveis.
- **Apps integrados:**
  - **Gerenciador de Tarefas:** criação, edição inline (título, prioridade e prazo), conclusão, busca, filtros por status/prioridade, ordenação, drag-and-drop (`@hello-pangea/dnd`) e limpeza de concluídas.
  - **Terminal:** simulação de comandos com histórico.
  - **Music Player:** controles e visualizador animado.
  - **Explorer:** navegação entre pastas e pré-visualização de arquivos.
  - **System Monitor:** acompanhamento visual de CPU, memória e GPU.
  - **Notes:** anotações rápidas com salvamento local.
  - **Settings:** troca de tema e preferências do desktop.
- **Persistência local:** dados e preferências salvos em `localStorage`, com utilitários de data pensados para evitar problemas de fuso horário.

## 🛠️ Tecnologias

- **React** + **TypeScript** (modo estrito)
- **Vite**
- **Framer Motion** (animações e gestos)
- **Lucide React** (ícones)
- **@hello-pangea/dnd** (arrastar e soltar nas tarefas)
- **CSS** (variáveis, *backdrop-filter* e responsividade)

## 📂 Estrutura do projeto

```text
src/
├── components/
│   ├── ItemTarefa.tsx      # Card de tarefa com edição inline
│   ├── LockScreen.tsx      # Tela de bloqueio com seletor de países
│   └── countryLandmarks.ts # Dados e caminhos das imagens em public/
├── utils/                  # Helpers de datas e armazenamento (localStorage)
├── App.tsx                 # Orquestração do desktop e janelas
├── App.css                 # Estilos do Nexus e Dark Mode
└── index.css               # Estilos base e resets
public/
├── brasil.jpg
├── eua.jpg
├── franca.jpg
├── japao.jpg
├── egito.jpg
├── inglaterra.jpg
└── mojave-bg.jpg
```

## ⚙️ Como rodar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev
```

## 📦 Build e preview

```bash
# Gerar build de produção
npm run build

# Visualizar o build localmente
npm run preview
```

## 🖼️ Observação sobre assets

As imagens de fundo e dos países ficam em `public/` e são carregadas com `import.meta.env.BASE_URL`, garantindo que os caminhos funcionem tanto em `localhost` quanto em deploys com subpasta (como GitHub Pages).

## 🗺️ Próximos passos

- [ ] Substituir estilos inline restantes dos botões por classes semânticas no `App.css`.
- [ ] Adicionar barra de progresso de tarefas concluídas.
- [ ] Incluir opção de desfazer ao remover uma tarefa.