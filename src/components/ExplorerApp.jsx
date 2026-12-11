import { useState } from 'react';
import { Folder, FileText, ChevronRight, ArrowLeft } from 'lucide-react';

const FILE_SYSTEM = {
  root: {
    name: 'NEXUS',
    children: [
      {
        id: 'projetos',
        name: 'Projetos',
        type: 'folder',
        items: [
          {
            id: 'nexus-os',
            name: 'nexus-os.app',
            type: 'file',
            meta: 'Frontend • React + Framer Motion',
            content:
              'Sistema operacional no navegador com estética Liquid Glass, janelas arrastáveis e módulos interativos.',
          },
          {
            id: 'bi-analytics',
            name: 'dashboard-bi.pbix',
            type: 'file',
            meta: 'Dados • Power BI & ETL',
            content:
              'Painéis analíticos e automações de dados focados em clareza visual e tomada de decisão.',
          },
        ],
      },
      {
        id: 'sistema',
        name: 'Sistema',
        type: 'folder',
        items: [
          {
            id: 'readme-sys',
            name: 'arquitetura.md',
            type: 'file',
            meta: 'Documentação • v3.0',
            content:
              'Arquitetura modular baseada em componentes React, transições suaves e visual minimalista.',
          },
        ],
      },
      {
        id: 'notas',
        name: 'Notas',
        type: 'folder',
        items: [
          {
            id: 'roadmap-nota',
            name: 'proximos-passos.txt',
            type: 'file',
            meta: 'Nota rápida',
            content:
              'Finalizar Explorer, System Monitor e Settings para deixar o NEXUS completo no portfólio.',
          },
        ],
      },
    ],
  },
};

export function ExplorerApp() {
  const [currentFolder, setCurrentFolder] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const folders = FILE_SYSTEM.root.children;
  const activeItems = currentFolder ? currentFolder.items : folders;

  const handleOpenItem = (item) => {
    if (item.type === 'folder') {
      setCurrentFolder(item);
      setSelectedFile(null);
    } else {
      setSelectedFile(item);
    }
  };

  const handleBack = () => {
    setCurrentFolder(null);
    setSelectedFile(null);
  };

  return (
    <div className="explorer-container">
      {/* Barra de navegação interna */}
      <div className="explorer-toolbar">
        {currentFolder ? (
          <button className="explorer-back-btn" onClick={handleBack}>
            <ArrowLeft size={14} />
            <span>Voltar</span>
          </button>
        ) : (
          <span className="explorer-path">NEXUS /</span>
        )}

        {currentFolder && (
          <span className="explorer-path">
            NEXUS <ChevronRight size={13} /> {currentFolder.name}
          </span>
        )}
      </div>

      {/* Lista de pastas e arquivos */}
      <div className="explorer-grid">
        <div className="explorer-list">
          {activeItems.map((item) => {
            const isFolder = item.type === 'folder';
            const isSelected = selectedFile?.id === item.id;

            return (
              <button
                key={item.id}
                className={`explorer-item ${isSelected ? 'active' : ''}`}
                onClick={() => handleOpenItem(item)}
              >
                {isFolder ? (
                  <Folder size={17} className="explorer-icon-folder" />
                ) : (
                  <FileText size={17} className="explorer-icon-file" />
                )}
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Painel de detalhes */}
        <div className="explorer-preview">
          {selectedFile ? (
            <>
              <div className="explorer-preview-title">{selectedFile.name}</div>
              <div className="explorer-preview-meta">{selectedFile.meta}</div>
              <p className="explorer-preview-text">{selectedFile.content}</p>
            </>
          ) : (
            <p className="explorer-preview-empty">
              {currentFolder
                ? 'Clique em um arquivo para ver os detalhes.'
                : 'Abra uma pasta para explorar os itens do NEXUS.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}