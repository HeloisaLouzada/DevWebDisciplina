export interface ICliente {
    Id: string;
    Nome: string;
    Telefone: string;
    Identification: string;
    ClienteCidadeId: string;
    CidadeId: string;
}

export class Cliente implements ICliente {
    public constructor (public Id: string, public Nome: string, public Telefone: string, public Identification: string, public ClienteCidadeId: string, public CidadeId: string) {
        this.Id = Id;
        this.Nome = Nome;
        this.Telefone = Telefone;
        this.Identification = Identification;
        this.ClienteCidadeId = ClienteCidadeId;
        this.CidadeId = CidadeId;
    }
}
