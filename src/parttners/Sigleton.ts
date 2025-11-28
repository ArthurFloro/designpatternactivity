import { EventManager } from "./Observer";

export class AppConfig {
    private static instance: AppConfig

    public theme: 'light' | 'dark' = 'light'
    public language: string = 'pt-BR'
    public screenSize: string = '1920X1080'

    public eventManager: EventManager

    private constructor() {
        this.eventManager = new EventManager()
    }

    public static getInstance(): AppConfig {
        if (!AppConfig.instance) {
            AppConfig.instance = new AppConfig()
        }
        return AppConfig.instance
    }

    public setTheme(theme: 'light' | 'dark') {
        this.theme = theme
        this.eventManager.notify('CONFIGURACAO_ALTERADA', `Tema alterado para ${theme}`)
    }
}