export interface Observer {
    update(event: string, data: any): void
}

// classe que exibe os alertas
export class LogPanel implements Observer {
    update(event: string, data: any): void {
        console.log(`[ALERTA - ${event}]: ${data} `)
    }
}

// gerenciador de eventos
export class EventManager {
    private listeners: Observer[] = []

    subscribe(listener: Observer): void {
        this.listeners.push(listener)
    }

    notify(event: string, data: any): void {
        this.listeners.forEach(observer => observer.update(event, data))
    }
}

