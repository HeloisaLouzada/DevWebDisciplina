import type { BaseConfig } from "./BaseConfig";

class PedidoRoutes {
    protected config: BaseConfig;
    protected name: string;
    constructor(config: BaseConfig) {
        this.config = config;
        this.name = '/Pedido';
    };

    get entity(): string {
        return `${this.name}`;
    };

    get delete(): string {
        return `${this.name}/${this.config.id}`;
    };

    get update(): string {
      return `${this.name}/${this.config.id}`;
  };
};

export default PedidoRoutes;
