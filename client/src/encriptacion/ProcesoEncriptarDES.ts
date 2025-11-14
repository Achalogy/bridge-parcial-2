import crypto from "crypto";
import type { InterfaceEncriptar } from "./InterfaceEncriptar";

export class ProcesoEncriptarDES implements InterfaceEncriptar {
  async encryptar(message: string, password: string): Promise<string> {
    const key = Buffer.alloc(8);
    key.write(password);
    // const key = Buffer.from(password, "utf8").subarray(0, 8); // DES usa 8 bytes de clave
    const cipher = crypto.createCipheriv("des-ecb", key, null);
    let encrypted = cipher.update(message, "utf8", "base64");
    encrypted += cipher.final("base64");
    return encrypted;
  }
}