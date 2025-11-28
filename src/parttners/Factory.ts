import { AppConfig } from "./Sigleton";

// interface comum para todas as ferramentas
export interface Ferramenta {
    usar(): void
    getNome(): string
}

// ferramentas concretas
class Pincel implements Ferramenta {
    usar(): void {
        console.log('Pintando com o pincel')
    }
    getNome(): string {
        return "Pincel"
    }    
}

class Caneta implements Ferramenta {
    usar(): void {
        console.log('Pintando com o pincel')
    }
    getNome(): string {
        return "Pincel"
    }    
}

class Borracha implements Ferramenta {
    usar(): void {
        console.log('Pintando com o pincel')
    }
    getNome(): string {
        return "Pincel"
    }    
}


// adapter parttner 
// simulando que a classe veio de uma lib antiga
export class FerramentaLegada {
    desenhar_linha() {
        console.log('desenhando linha com algoritmo antigo')
    }
}

// o adapter faz a classe antiga parecer uma Ferramenta 
class AdapterFerramentaAntiga implements Ferramenta {
    private ferramentalegada: FerramentaLegada

    constructor(ferramentralegada: FerramentaLegada) {
        this.ferramentalegada = ferramentralegada
    }
 
    usar(): void {
        console.log('Usando adaptador para ferramenta antiga')
        this.ferramentalegada.desenhar_linha
    }

    getNome(): string {
        return "Ferramenta legada (adaptada)"
    }
}

// FACTORY PARTTERN
export class FerramentaFactory {
    static createTool(type: 'pincel' | 'caneta' | 'borracha' | 'legado'): Ferramenta {
        switch (type) {
            case 'pincel': return new Pincel();
            case 'caneta': return new Caneta();
            case 'borracha': return new Borracha();
            case 'legado': return new AdapterFerramentaAntiga(new FerramentaLegada());
            default: throw new Error("Ferramenta desconhecida");
        }
    }
}