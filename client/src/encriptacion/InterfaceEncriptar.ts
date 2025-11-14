export interface InterfaceEncriptar {
  encryptar(message: string, password: string | null): Promise<string>;
}