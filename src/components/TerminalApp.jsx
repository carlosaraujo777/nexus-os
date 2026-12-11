import { useState, useRef, useEffect } from 'react';

export function TerminalApp() {
  const [history, setHistory] = useState([
    { type: 'system', text: 'NEXUS OS Terminal [Versão 3.0]' },
    { type: 'system', text: 'Digite "help" para ver os comandos disponíveis.' },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    const newEntries = [{ type: 'user', text: `carlos@nexus:~$ ${input}` }];

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    } else if (cmd === 'help') {
      newEntries.push({
        type: 'output',
        text: 'Comandos: help, whoami, date, neofetch, clear',
      });
    } else if (cmd === 'whoami') {
      newEntries.push({
        type: 'output',
        text: 'carlos_alexandre — Dev Frontend & Analista de Dados 🚀',
      });
    } else if (cmd === 'date') {
      newEntries.push({
        type: 'output',
        text: new Date().toLocaleString('pt-BR'),
      });
    } else if (cmd === 'neofetch') {
      newEntries.push({
        type: 'output',
        text: 'OS: NEXUS Digital Experience | UI: Liquid Glass | Stack: React + Vite',
      });
    } else {
      newEntries.push({
        type: 'error',
        text: `Comando não encontrado: "${cmd}". Digite "help".`,
      });
    }

    setHistory((prev) => [...prev, ...newEntries]);
    setInput('');
  };

  return (
    <div className="terminal-container">
      <div className="terminal-history">
        {history.map((item, idx) => (
          <div key={idx} className={`terminal-line ${item.type}`}>
            {item.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleCommand} className="terminal-input-row">
        <span className="terminal-prompt">carlos@nexus:~$</span>
        <input
          type="text"
          className="terminal-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite um comando..."
          autoFocus
        />
      </form>
    </div>
  );
}