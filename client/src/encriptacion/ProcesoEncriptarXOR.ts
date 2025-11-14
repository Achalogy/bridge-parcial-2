import type { InterfaceEncriptar } from "./InterfaceEncriptar";

export class ProcesoEncriptarXOR implements InterfaceEncriptar {
  async encryptar(message: string, password: string | null): Promise<string> {
    if (!password) throw new Error("Se requiere una clave para el cifrado XOR.");

    let result = "";
    for (let i = 0; i < message.length; i++) {
      const charCode = message.charCodeAt(i);
      const keyCode = password.charCodeAt(i % password.length);
      result += String.fromCharCode(charCode ^ keyCode);
    }

    return Buffer.from(result, "utf8").toString("base64");
  }
}
