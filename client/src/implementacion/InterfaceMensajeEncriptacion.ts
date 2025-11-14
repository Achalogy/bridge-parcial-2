export interface InterfaceMensajeEncriptacion {
  EncriptarMensaje(message: string, password: string | null): Promise<string>;
}