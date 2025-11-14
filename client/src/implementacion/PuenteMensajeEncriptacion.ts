import type { InterfaceEncriptar } from "../encriptacion/InterfaceEncriptar";
import type { InterfaceMensajeEncriptacion } from "./InterfaceMensajeEncriptacion";

export class PuenteMensajeEncriptacion implements InterfaceMensajeEncriptacion {
  private ProcesoEncryptacion: InterfaceEncriptar;

  constructor(ProcesoEncryptacion: InterfaceEncriptar) {
    this.ProcesoEncryptacion = ProcesoEncryptacion;
  }

  async EncriptarMensaje(message: string, password: string | null): Promise<string> {
    return this.ProcesoEncryptacion.encryptar(message, password);
  }
}
