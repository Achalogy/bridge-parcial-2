import type { InterfaceEncriptar } from "./InterfaceEncriptar";

export class ProcesoSinEncriptar implements InterfaceEncriptar {
  async encryptar(message: string): Promise<string> {
    return message;
  }
}