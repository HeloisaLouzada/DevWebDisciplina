// src/repositories/CidadeRepository.ts
import api from '@/services/api';
import type { ICidade } from '../Cidade';
import { Cidade } from '../Cidade';
import CidadeRoutes from './apiRoutes/CidadeRoutes';

export default class CidadeRepository {
  apiClient;

  constructor() {
    this.apiClient = api;
  }

  createBaseRoute() {
    return new CidadeRoutes({}).entity;
  }

  createDeleteRoute(id: string) {
    return new CidadeRoutes({ id }).delete;
  }

  createUpdateRoute(id: string) {
    return new CidadeRoutes({ id }).update; // Certifique-se de que a rota de atualização está correta
}

  async fetchAllCidade() {
    try {
      const baseRoute = this.createBaseRoute();
      const response = await this.apiClient.get(baseRoute);

      if (!response.data || !response.data.value) {
        console.warn("Nenhum dado válido retornado do servidor.");
        return [];
      }

      // Filtra cidades para evitar registros inválidos
      return response.data.value
        .filter((cidade: ICidade) => cidade.Id && cidade.Nome) // Remove dados corrompidos
        .map((cidade: ICidade) => new Cidade(cidade.Id, cidade.Nome));

    } catch (error) {
      console.error("Erro ao buscar cidades:", error);
      return []; // Retorna um array vazio para evitar erro no front
    }
  }

  async createCidade(form: ICidade) {
    try {
      const baseRoute = this.createBaseRoute();
      const response = await this.apiClient.post(baseRoute, form);

      return response.data || null; // Retorna os dados ou null se falhar
    } catch (error) {
      console.error("Erro ao criar cidade:", error);
      return null;
    }
  }

  async updateCidade(Id: string, form: ICidade) {
    try {
        const updateRoute = this.createUpdateRoute(Id); // Cria a rota de atualização com o ID
        const response = await this.apiClient.put(updateRoute, form);
        return response.data || null;
    } catch (error) {
        console.error("Erro ao atualizar cidade:", error);
        return null;
    }
}

  async deleteCidade(Id: string) {
    try {
      const deleteRoute = this.createDeleteRoute(Id);
      const response = await this.apiClient.delete(deleteRoute);

      return response.status === 204; // Retorna true se deletado com sucesso
    } catch (error) {
      console.error("Erro ao excluir cidade:", error);
      return false;
    }
  }
}
