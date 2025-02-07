import type { ICidade } from '@/model/Cidade';
import CidadeRepository from '../model/repositories/CidadeRepository';

export default class CidadeController {
  cidadeRepository;
  constructor() {
    this.cidadeRepository = new CidadeRepository();
  }

  async getAll() {
    return await this.cidadeRepository.fetchAllCidade();
  }

  async create(form: string) {
    if (import.meta.env.VITE_MOCK === "true") return
    return await this.cidadeRepository.createCidade(form);
  }

  async update(id: string, item: ICidade) {
    if (import.meta.env.VITE_MOCK === "true") return
    return await this.cidadeRepository.updateCidade(id, item);
  }

  async delete(id: string) {
    if (import.meta.env.VITE_MOCK === "true") return
    return await this.cidadeRepository.deleteCidade(id);
  }
}
