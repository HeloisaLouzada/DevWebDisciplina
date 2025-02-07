export interface IPedido {
    Id: string;
    Data: string;
    Valor: number;
    PedidoClienteId: string;
    ClienteId: string;
}

export class Pedido implements IPedido {
    public constructor (public Id: string, public Data: string, public Valor: number, public PedidoClienteId: string, public ClienteId: string) {
        this.Id = Id;
        this.Data = Data;
        this.Valor = Valor;
        this.PedidoClienteId = PedidoClienteId;
        this.ClienteId = ClienteId;
    }
}
