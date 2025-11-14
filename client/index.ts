import colors from 'chalk'
import figlet from 'figlet'
import { select, input, password } from "@inquirer/prompts";
import { EncryptionBridgeFactory } from './src/factory/EncryptionBridgeFactory';

console.clear();
console.log(colors.yellow.bold(figlet.textSync("FACTORY BRIDGE"))); // Cambié el título :)
console.log(colors.green.bold("By Miguel Vargas (Acha)"));

let factory: EncryptionBridgeFactory;
try {
  const configPath = 'encryption.config.json';
  factory = new EncryptionBridgeFactory(configPath);
  await factory.initialize(); // Carga el config y los módulos
} catch (error) {
  console.error(colors.red.bold("Error fatal: No se pudo iniciar la aplicación."), error);
  process.exit(1);
}


while (1) {
  const option = await select({
    message: "Seleccione el tipo de encriptación a usar",
    choices: factory.menuChoices
  });

  console.clear();

  if (option == "salir") {
    console.log("Adiooos :D");
    process.exit(0);
  }

  const msg = await input({
    message: "Escriba el mensaje a encriptar:",
    required: true
  });
  const pwd = (option != "no" && option != "salir") ? await password({
    message: "Escriba la contraseña a usar:",
  }) : "";

  let toProcess = [];
  if (option != "all") {
    toProcess.push(option);
  } else {
    toProcess = factory.getAllStrategyKeys();
  }

  const resultados = toProcess.map(async x => {
    let resp;
    try {
      const bridge = factory.createBridge(x as any);

      resp = await bridge.EncriptarMensaje(msg, pwd);

    } catch (error: any) {
      console.error(colors.red(`Error procesando '${x}': ${error.message}`));
      resp = "ERROR";
    }

    return ({
      tipo: x,
      mensaje: msg,
      contraseña: pwd,
      resultado: resp
    });
  });

  console.table(await Promise.all(resultados));
}
