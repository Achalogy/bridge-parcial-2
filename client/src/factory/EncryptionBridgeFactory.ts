import * as fs from 'fs/promises';
import * as path from 'path';
import { PuenteMensajeEncriptacion } from '../implementacion/PuenteMensajeEncriptacion';
import type { InterfaceMensajeEncriptacion } from '../implementacion/InterfaceMensajeEncriptacion';

import type { InterfaceEncriptar } from '../encriptacion/InterfaceEncriptar'; // Ajusta esta ruta
import colors from 'chalk';

type StrategyConstructor = new () => InterfaceEncriptar;

interface StrategyConfig {
  key: string;
  modulePath: string;
  className: string;
  name: string;
  description: string;
}
interface Config {
  strategies: StrategyConfig[];
}

export class EncryptionBridgeFactory {
  private strategyConstructors: Map<string, StrategyConstructor> = new Map();

  public menuChoices: any[] = [];

  private configPath: string;

  constructor(configFilePath: string) {
    this.configPath = path.resolve(process.cwd(), configFilePath);
  }

  public async initialize(): Promise<void> {
    console.log(`Cargando configuración desde: ${this.configPath}`);

    try {
      const data = await fs.readFile(this.configPath, 'utf-8');
      const config: Config = JSON.parse(data);

      for (const strategy of config.strategies) {
        const resolvedModulePath = path.resolve(process.cwd(), strategy.modulePath);

        const module = await import(resolvedModulePath);

        const StrategyClass = module[strategy.className];

        if (StrategyClass) {
          this.strategyConstructors.set(strategy.key, StrategyClass);

          this.menuChoices.push({
            value: strategy.key,
            name: strategy.name,
            description: strategy.description
          });
        } else {
          console.warn(colors.red(`No se pudo cargar la clase '${strategy.className}' desde '${strategy.modulePath}'`));
        }
      }

      this.menuChoices.push({ value: "all", description: "Probar todos", name: "Todos los cifrados" });
      this.menuChoices.push({ value: "salir", description: "Salir", name: "Salir" });

    } catch (error) {
      console.error(colors.red.bold("Falló la inicialización de la Factory:"), error);
      throw new Error("No se pudo cargar la configuración de encriptación.");
    }
  }

  public createBridge(type: string): InterfaceMensajeEncriptacion {
    const StrategyClass = this.strategyConstructors.get(type);

    if (!StrategyClass) {
      throw new Error(`Tipo de encriptación desconocido: ${type}`);
    }

    const strategyInstance = new StrategyClass();

    return new PuenteMensajeEncriptacion(strategyInstance);
  }

  public getAllStrategyKeys(): string[] {
    return Array.from(this.strategyConstructors.keys());
  }
}