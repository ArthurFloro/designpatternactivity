// o estado que queremos salvar
export interface EditorState {
    content: string
    toolName: string
}

// Memento: o objeto guarda o estado congelado
export class Memento {
    constructor(private state: EditorState) {}

    getState(): EditorState {
        return this.state
    }
}

// gerencia a pilha de historicos
export class History {
    private mementos: Memento[] = []

    public push(memento: Memento): void {
        this.mementos.push(memento)
    }

    public pop(): Memento | undefined {
        return this.mementos.pop()
    }
}