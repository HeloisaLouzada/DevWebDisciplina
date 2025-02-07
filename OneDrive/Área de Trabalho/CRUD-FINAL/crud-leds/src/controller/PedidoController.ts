import type { IPedido } from '@/model/Pedido';
import PedidoRepository from '@/model/repositories/PedidoRepository';

export default class PedidoController {
  pedidoRepository;
  constructor() {
    this.pedidoRepository = new PedidoRepository();
  }

  async getAll() {
    return await this.pedidoRepository.fetchAllPedido();
  }

  async create(form: IPedido) {
    if (import.meta.env.VITE_MOCK === "true") return
    return await this.pedidoRepository.createPedido(form);
  }

  async update(id: string, item: IPedido) {
    if (import.meta.env.VITE_MOCK === "true") return
    return await this.pedidoRepository.updatePedido(id, item);
  }

  async delete(id: string) {
    if (import.meta.env.VITE_MOCK === "true") return
    return await this.pedidoRepository.deletePedido(id);
  }
}
