// src/index.ts
import { AppConfig } from "./src/parttners/Sigleton";
import { LogPanel } from "./src/parttners/Observer";
import { FerramentaFactory, Ferramenta } from "./src/parttners/Factory";
import { History, Memento, EditorState } from "./src/parttners/Memento";

// Classe principal que simula o Editor (Originator do Memento)
class Editor {
    private content: string = "";
    private currentTool: Ferramenta;
    private history: History = new History();
    private config: AppConfig;

    constructor() {
        this.config = AppConfig.getInstance();
        // Configurando ferramenta padrão
        this.currentTool = FerramentaFactory.createTool('caneta');
    }

    // Ação de desenhar
    public desenhar(novoConteudo: string) {
        this.save(); // Salva estado antes de mudar (Auto-save para permitir Ctrl+Z)
        
        this.content += ` [${novoConteudo}]`;
        this.currentTool.usar();
        console.log(`Tela atual: ${this.content}`);
    }

    // Trocar ferramenta (Factory + Observer)
    public setTool(toolType: 'pincel' | 'caneta' | 'borracha' | 'legado') {
        this.currentTool = FerramentaFactory.createTool(toolType);
        
        // Notifica via Singleton (que contem o EventManager)
        this.config.eventManager.notify("FERRAMENTA_TROCADA", `Ferramenta trocada para ${this.currentTool.getNome()}`);
    }

    // --- Lógica do Memento ---
    public save(): void {
        const state: EditorState = {
            content: this.content,
            toolName: this.currentTool.getNome()
        };
        this.history.push(new Memento(state));
        this.config.eventManager.notify("ESTADO_SALVO", "Estado salvo no histórico.");
    }

    public undo(): void {
        const memento = this.history.pop();
        if (memento) {
            const state = memento.getState();
            this.content = state.content;
            // Opcional: restaurar também a ferramenta que estava sendo usada
            // this.currentTool = ... (lógica para restaurar ferramenta)
            
            console.log("Desfazendo ação...");
            console.log(`Tela restaurada: ${this.content}`);
            this.config.eventManager.notify("ESTADO_RESTAURADO", "Estado restaurado com sucesso.");
        } else {
            console.log("Nada para desfazer.");
        }
    }
}

// --- EXECUÇÃO DO DESAFIO ---

// 1. Configuração Inicial (Singleton e Observer)
const config = AppConfig.getInstance();
const logger = new LogPanel();

// Inscreve o painel de logs para escutar eventos globais
config.eventManager.subscribe(logger);

console.log("--- INICIANDO ESTÚDIO CRIATIVO DIGITAL ---");
console.log(`Tema inicial: ${config.theme}`);

// 2. Criação do Editor
const editor = new Editor();

// 3. Uso do Factory e Memento
console.log("\n--- AÇÃO 1: Desenhando com a ferramenta padrão ---");
editor.desenhar("Círculo");

console.log("\n--- AÇÃO 2: Trocando ferramenta (Factory) ---");
editor.setTool('pincel'); // Dispara Observer
editor.desenhar("Sombra");

console.log("\n--- AÇÃO 3: Usando ferramenta antiga (Adapter) ---");
editor.setTool('legado');
editor.desenhar("Linha Reta");

console.log("\n--- AÇÃO 4: Testando Singleton ---");
config.setTheme('dark'); // Dispara Observer

console.log("\n--- AÇÃO 5: Desfazendo ações (Memento) ---");
editor.undo(); // Remove "Linha Reta"
editor.undo(); // Remove "Sombra"

console.log("\n--- FIM DA SIMULAÇÃO ---");