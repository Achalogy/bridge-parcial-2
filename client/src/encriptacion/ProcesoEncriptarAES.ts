
import crypto from "crypto";
import type { InterfaceEncriptar } from "./InterfaceEncriptar";

export class ProcesoEncriptarAES implements InterfaceEncriptar {
  async encryptar(message: string, password: string): Promise<string> {
    // const key = Buffer.from(password, "utf8");
    const key = Buffer.alloc(16)
    key.write(password)
    const cipher = crypto.createCipheriv("aes-128-ecb", key, null);
    let encrypted = cipher.update(message, "utf8", "base64");
    encrypted += cipher.final("base64");
    return encrypted;
  }
}
