# Historial de agentes

## 2026-10-13T17:00:00Z · saulchoque123 · Claude Code (Sonnet 5.5)

- **Sesión:** https://claude.ai/code/session_01FL1WLWxeWuu3Apnn184CXF
- **Rama:** n/d (sin repositorio git)
- **Repositorios:** tilcai-sdk (nuevo)

### Prompt

> escribe un paquete npm 'tilcai-sdk' para usar las capacidades de tilcai en otros proyectos nodejs (verifica su funcionamiento en monad, avalanche y stellar) y dejalo listo para publicar

### Salida

Ver la entrada siguiente: el mismo trabajo continuó con la aclaración de alcance.

## 2026-10-13T17:35:43Z · saulchoque123 · Claude Code (Sonnet 5.5)

- **Sesión:** https://claude.ai/code/session_01FL1WLWxeWuu3Apnn184CXF
- **Rama:** n/d (sin repositorio git)
- **Repositorios:** tilcai-sdk (nuevo). Solo se leyeron tilcai-core, tilcai-infrastructure, tilcai-mcp, tilcai-cctp-engine y tilcai-web; no se modificaron.

### Prompt

> las funcionalidades mas importantes son la emision de scas, pagos crosschain y x402, pero de igual manera analiza la organizacion para analizar que otras funciones mas tiene

### Salida

Paquete `tilcai-sdk` 0.1.0 creado (ESM + CJS + tipos, cero dependencias en runtime; `viem` y `@stellar/stellar-sdk` opcionales). Cubre pagos crosschain Avalanche/Monad → Stellar (gasless, account, external), emisión de SCA, x402 (comprador, vendedor, facilitador), vault, monitor, relayer y los contratos offline de tilcai-core. 69 pruebas contra servidores simulados, typecheck, build y smoke del tarball en limpio. `npm run live` contra la instancia testnet: 21 PASS, 0 FAIL, 2 SKIP (emisión de SCA: la clave no tiene scopes `accounts:*`; sin liquidación real de fondos). Pendiente para publicar: crear el repositorio TilcAI/tilcai-sdk y `npm publish` con una cuenta npm (no hay sesión iniciada).

## 2026-10-13T18:14:20Z · saulchoque123 · Claude Code (Sonnet 5.5)

- **Sesión:** https://claude.ai/code/session_01FL1WLWxeWuu3Apnn184CXF
- **Rama:** n/d (sin repositorio git)
- **Repositorios:** tilcai-sdk. Solo se leyeron tilcai-infrastructure y tilcai-core; no se modificaron.

### Prompt

> genial, ahora realiza pruebas del SDK con las variables de 'tilcai/.env' donde hay secret keys y addresses de cuentas evm (avalanche, monad) y stellar, todas ellas con usdc, realiza pruebas enviando y recibiendo usdc entre ellas, asi como emitiendo scas y los endpoints x402

### Salida

Pruebas con fondos reales de testnet, con importes de 0.01 USDC y saldos comprobados en cadena. `npm run e2e:wallet`: 12 PASS, 0 FAIL (desembolsos del vault a la wallet EVM y a la cuenta Stellar; pagos crosschain Avalanche→Stellar y Monad→Stellar hasta SETTLED; x402 settle real con ida y vuelta entre dos cuentas EVM en ambas redes y XLM en Stellar). `npm run e2e:sca`: 15 PASS, 0 FAIL (SCA emitidas en Avalanche, Monad y Stellar, incluida una con dueño Ed25519; fondeadas y pagando a Stellar con firma de passkey). Hallazgos: el `.env` trae una clave EVM y una dirección Stellar sin secreta, así que no se probaron pagos en USDC desde Stellar; la clave de operador no tiene scopes `accounts:*` en la instancia compartida, por lo que la emisión se hizo contra una copia local de tilcai-infrastructure (relayer y contratos reales); `tilcai-infrastructure` no tenía instalado `qrcode-generator`. Se añadió `SoftwarePasskey` al SDK.

## 2026-10-13T18:26:50Z · saulchoque123 · Claude Code (Sonnet 5.5)

- **Sesión:** https://claude.ai/code/session_01FL1WLWxeWuu3Apnn184CXF
- **Rama:** n/d (sin repositorio git)
- **Repositorios:** tilcai-sdk. Solo se leyeron tilcai-infrastructure y tilcai-core; no se modificaron.

### Prompt

> actualize el env con secret keys de stellar, prueba ahora

### Salida

El `.env` pasó a `TEST_EVM_ADDRESS`, `TEST_EVM_SECRET_KEY`, `TEST_STELLAR_ADDRESS` (cuenta nueva con 20 USDC) y `TEST_STELLAR_SECRET_KEY`; las claves derivan sus direcciones. `npm run e2e:wallet` (13 PASS) y `npm run e2e:sca` (SCA en las tres redes, dos pagos desde SCA con passkey) pasan; saldos exactos. Con la clave Stellar: x402 en XLM ida y vuelta contra el facilitador real y una SCA Stellar con dueño Ed25519 recibiendo fondos por x402 (`payTo = C…`). Hallazgo: el facilitador responde `unsupported_asset` para el SAC de USDC de Stellar Testnet (falta en la lista del plugin x402 del relayer), por lo que el pago x402 en USDC desde Stellar no se pudo completar; los scripts lo registran como SKIP. Scripts actualizados a los nuevos nombres de variables.

## 2026-10-13T20:08:28Z · saulchoque123 · Claude Code (Sonnet 5.5)

- **Sesión:** https://claude.ai/code/session_01FL1WLWxeWuu3Apnn184CXF
- **Rama:** n/d (sin repositorio git)
- **Repositorios:** tilcai-sdk (añadido `EvmRelayer`); WillFolks: willfolks-BE, willfolks-expo-app (uso del SDK).

### Prompt

> Genial, ahora implementa el uso del SDK de tilcai en el backend de willfolks (ahora mismo no puedo publicar el paquete en npm pero lo haré más tarde por lo que debería funcionar con el SDK en local como descargado de npm). Willfolks funciona en monad testnet, realiza pruebas e2e con las funcionalidades onchain desde la app de Android

> Realiza las llamadas a los contratos de validación de willfolks atraves de tilcai con la firma del backend

### Salida

Backend de WillFolks integrado con `tilcai-sdk` (instalado desde el tarball de `npm pack`): faucet y depósitos fiat por el vault de TilcAI, `resolve`/`claim`/`reclaim` del escrow enviados por el relayer de TilcAI con el veredicto firmado por el atestador del backend, juez de IA cobrado por x402 y cuentas inteligentes. El SDK ganó `EvmRelayer`. Verificado en Monad testnet con un humo por API (escrito para esto) y con un flujo Maestro en el emulador de Android: la app firma el stake, TilcAI paga el depósito, emite la SCA y el veredicto x402 se liquida; la meta se resolvió con una transacción enviada por el relayer de TilcAI. 37 pruebas e2e del backend y 75 del SDK. Pendiente: publicar el SDK y cambiar la dependencia a `^0.1.0`; la clave de operador de TilcAI no tiene scopes de cuentas, por lo que las SCA usan una instancia local de TilcAI.

## 2026-10-13T21:02:15Z · saulchoque123 · Claude Code (Sonnet 5.5)

- **Sesión:** https://claude.ai/code/session_01FL1WLWxeWuu3Apnn184CXF
- **Rama:** main
- **Repositorios:** tilcai-sdk (publicado en GitHub)

### Prompt

> genial, antes sube el sdk a la organizacion de github creando un nuevo repo mediante gh-cli o el mcp

### Salida

Repositorio público https://github.com/TilcAI/tilcai-sdk creado con gh y publicado en `main` (sin secretos: comprobado contra los valores de los `.env` locales; `results/`, `dist/` y `node_modules/` ignorados). El primer CI falló porque `node --test` no expande globs en Node 18/20: el script de pruebas lista los archivos y `engines` pasa a >=20 (viem necesita `crypto` global). CI en verde en Node 20 y 22.

## 2026-10-15T22:17:34Z · saulchoque · Claude Code (Sonnet 5.5)

- **Sesión:** https://claude.ai/code/session_0185g9fsVV9T5JBDkvrYoGqs
- **Rama:** `feat/qr-collections` (sin push)
- **Repositorios:** `tilcai-sdk`, `optipagos-backend`, `tilcai-infrastructure`

### Prompt

> verifica que el SDK de tilcai funciona con los nuevos cambios al QR, luego implementa el SDK de tilcai a optipagos (reemplaza la forma actual en la que optipagos usa tilcai en favor del SDK) (la generacion de qr debe de funcionar tanto como en el numero de pruebas como en el de producción) y pon los servicios de optipagos en linea (configura las subrutas de ngrok como antes) verifica el funcionamiento de los qrs

### Salida

El SDK no tenía soporte de QR: se añadió `tilcai.qr` (create, get, list, cancel, providers, waitForPayment, image), `TilcaiError.attempts` y `Health.qr`; versión 0.2.0. 82 pruebas pasan y se verificó contra una instancia real (Baneco emite, idempotencia, cancelación; ATC con HTTP 429 del sandbox).

## 2026-11-01T06:46:23Z · saulchoque · Codex / gpt-6.1-sol

- **Sesión:** n/d
- **Rama:** feat/third-party-credentials
- **Repositorios:** TilcAI/documentation, tilcai-infrastructure, tilcai-sdk, tilcai-mcp, tilcai-core, tilcai-web, tilcai-cctp-engine, .github

### Prompt

> actualiza todos los repositorios del proyecto, analiza el proyecto tilcai-infraestructure y planea la resolucion y modificaciones para resolver las issues asignadas, asi tambien investiga y crea documentacion para implementar facturacion enlinea para terceros y una fase intermedia facturando todo con una sola empresa usando el servicio de impuestos nacionales de bolivia

### Salida

Actualicé los **8 repositorios**, preservando tus cambios locales.

- **Correcciones:** rama `fix/saulchoque-vault-soroban-2026-11-01`, con cambios para #28, #35 y #42.
- **Credenciales:** rama `feat/third-party-credentials`, basada en las correcciones. API keys por tenant y entorno, caducidad, rotación, revocación e introspección.
- **SDK y MCP:** ramas `feat/third-party-credentials`, con soporte para rotación e inspección de permisos.

**Tests:** backend 206, SDK 85, MCP 7, Soroban 12 y despliegue 5: todos pasan. También pasaron typecheck, builds y comprobaciones entre backend, SDK y MCP.

Documentación: [resultados y ramas](/home/saul-bms/proyectos/tilcai/documentation/3-CONSTRUCCION/ESTADO_REPOSITORIOS_2026-11-01.md), [credenciales](/home/saul-bms/proyectos/tilcai/documentation/3-CONSTRUCCION/CREDENCIALES_TERCEROS_IMPLEMENTACION_2026-11-01.md) y [facturación SIN: empresa única y terceros](/home/saul-bms/proyectos/tilcai/documentation/2-ARQUITECTURA/TILCAI_FACTURACION_SIN_2026-11-01.md).

**Pendiente:** completar archivo/restauración real para #32 y verificar íntegramente la normativa/anexo SIN 2026. La facturación está documentada, todavía no implementada. Los cambios quedan locales, sin despliegue ni publicación.

## 2026-11-01T06:46:23Z · saulchoque · Codex / gpt-6.1-sol

- **Sesión:** n/d
- **Rama:** feat/third-party-credentials
- **Repositorios:** TilcAI/documentation, tilcai-infrastructure, tilcai-sdk, tilcai-mcp, tilcai-core, tilcai-web, tilcai-cctp-engine, .github

### Prompt

> posteriormente, luego de realizar la planeacion, realiza la implementacion y modificaciones necesarias  en una rama separada para tilcai infraestructure, realiza tests

### Salida

Actualicé los **8 repositorios**, preservando tus cambios locales.

- **Correcciones:** rama `fix/saulchoque-vault-soroban-2026-11-01`, con cambios para #28, #35 y #42.
- **Credenciales:** rama `feat/third-party-credentials`, basada en las correcciones. API keys por tenant y entorno, caducidad, rotación, revocación e introspección.
- **SDK y MCP:** ramas `feat/third-party-credentials`, con soporte para rotación e inspección de permisos.

**Tests:** backend 206, SDK 85, MCP 7, Soroban 12 y despliegue 5: todos pasan. También pasaron typecheck, builds y comprobaciones entre backend, SDK y MCP.

Documentación: [resultados y ramas](/home/saul-bms/proyectos/tilcai/documentation/3-CONSTRUCCION/ESTADO_REPOSITORIOS_2026-11-01.md), [credenciales](/home/saul-bms/proyectos/tilcai/documentation/3-CONSTRUCCION/CREDENCIALES_TERCEROS_IMPLEMENTACION_2026-11-01.md) y [facturación SIN: empresa única y terceros](/home/saul-bms/proyectos/tilcai/documentation/2-ARQUITECTURA/TILCAI_FACTURACION_SIN_2026-11-01.md).

**Pendiente:** completar archivo/restauración real para #32 y verificar íntegramente la normativa/anexo SIN 2026. La facturación está documentada, todavía no implementada. Los cambios quedan locales, sin despliegue ni publicación.

## 2026-11-01T06:46:23Z · saulchoque · Codex / gpt-6.1-sol

- **Sesión:** n/d
- **Rama:** feat/third-party-credentials
- **Repositorios:** TilcAI/documentation, tilcai-infrastructure, tilcai-sdk, tilcai-mcp, tilcai-core, tilcai-web, tilcai-cctp-engine, .github

### Prompt

> continua

### Salida

Actualicé los **8 repositorios**, preservando tus cambios locales.

- **Correcciones:** rama `fix/saulchoque-vault-soroban-2026-11-01`, con cambios para #28, #35 y #42.
- **Credenciales:** rama `feat/third-party-credentials`, basada en las correcciones. API keys por tenant y entorno, caducidad, rotación, revocación e introspección.
- **SDK y MCP:** ramas `feat/third-party-credentials`, con soporte para rotación e inspección de permisos.

**Tests:** backend 206, SDK 85, MCP 7, Soroban 12 y despliegue 5: todos pasan. También pasaron typecheck, builds y comprobaciones entre backend, SDK y MCP.

Documentación: [resultados y ramas](/home/saul-bms/proyectos/tilcai/documentation/3-CONSTRUCCION/ESTADO_REPOSITORIOS_2026-11-01.md), [credenciales](/home/saul-bms/proyectos/tilcai/documentation/3-CONSTRUCCION/CREDENCIALES_TERCEROS_IMPLEMENTACION_2026-11-01.md) y [facturación SIN: empresa única y terceros](/home/saul-bms/proyectos/tilcai/documentation/2-ARQUITECTURA/TILCAI_FACTURACION_SIN_2026-11-01.md).

**Pendiente:** completar archivo/restauración real para #32 y verificar íntegramente la normativa/anexo SIN 2026. La facturación está documentada, todavía no implementada. Los cambios quedan locales, sin despliegue ni publicación.

## 2026-11-01T06:46:23Z · saulchoque · Codex / gpt-6.1-sol

- **Sesión:** n/d
- **Rama:** feat/third-party-credentials
- **Repositorios:** TilcAI/documentation, tilcai-infrastructure, tilcai-sdk, tilcai-mcp, tilcai-core, tilcai-web, tilcai-cctp-engine, .github

### Prompt

> posteriormente, analiza y planea la implementacion de un sistema de emision de api keys para tercerros (optipagos, fexpo, etc) es mejor usar api keys? oauth?, etc, elige la mejor opcion para tilcai, lugo realiza las modificaciones en otra rama (esta debe estar al dia con los cambios realizados en la rama en la que se esta trabajando ahora), asi tambien modifica el sdk de tilcai y su mcp, y finalmente actualiza toda la documentacion con estos nuevos cambios

### Salida

Actualicé los **8 repositorios**, preservando tus cambios locales.

- **Correcciones:** rama `fix/saulchoque-vault-soroban-2026-11-01`, con cambios para #28, #35 y #42.
- **Credenciales:** rama `feat/third-party-credentials`, basada en las correcciones. API keys por tenant y entorno, caducidad, rotación, revocación e introspección.
- **SDK y MCP:** ramas `feat/third-party-credentials`, con soporte para rotación e inspección de permisos.

**Tests:** backend 206, SDK 85, MCP 7, Soroban 12 y despliegue 5: todos pasan. También pasaron typecheck, builds y comprobaciones entre backend, SDK y MCP.

Documentación: [resultados y ramas](/home/saul-bms/proyectos/tilcai/documentation/3-CONSTRUCCION/ESTADO_REPOSITORIOS_2026-11-01.md), [credenciales](/home/saul-bms/proyectos/tilcai/documentation/3-CONSTRUCCION/CREDENCIALES_TERCEROS_IMPLEMENTACION_2026-11-01.md) y [facturación SIN: empresa única y terceros](/home/saul-bms/proyectos/tilcai/documentation/2-ARQUITECTURA/TILCAI_FACTURACION_SIN_2026-11-01.md).

**Pendiente:** completar archivo/restauración real para #32 y verificar íntegramente la normativa/anexo SIN 2026. La facturación está documentada, todavía no implementada. Los cambios quedan locales, sin despliegue ni publicación.

## 2026-11-02T01:14:59Z · saulchoque · Codex / gpt-6.1-sol

- **Sesión:** n/d
- **Rama:** feat/third-party-credentials
- **Repositorios:** documentation, tilcai-core, tilcai-infrastructure, tilcai-sdk, tilcai-mcp, tilcai-web, tilcai-cctp-engine, .github

### Prompt

> actualiza los readme de todos los repos tambien, y haz push

### Salida

Actualicé el README de este repositorio con su alcance en la entrega, ramas publicadas, enlaces a la documentación y pendientes. Los cambios se publicaron en la rama indicada. Se revisaron el formato del diff y los enlaces locales de los README; no se modificó código ni se ejecutaron pruebas funcionales.

## 2026-11-02T02:49:26Z · saulchoque · Codex / gpt-6.1-terra

- **Sesión:** n/d
- **Rama:** feat/third-party-credentials
- **Repositorios:** tilcai-infrastructure, tilcai-sdk, tilcai-mcp

### Prompt

> actualiza el agents history en las ramas de mis implementaciones, asi como un resumen de lo que se implemento en la rama y como

### Salida

Se incorporaron auth.context() y apiKeyProvider dinámico para cargar la credencial en cada solicitud y reintento, con errores redactados y rechazo de redirecciones. Requiere backend compatible con endpoint de introspección. Validación previa: 85 tests, typecheck y builds ESM/CJS.

## 2026-11-02T02:59:28Z · saulchoque · Codex / gpt-6.1-terra

- **Sesión:** n/d
- **Rama:** feat/third-party-credentials
- **Repositorios:** tilcai-infrastructure, tilcai-sdk, tilcai-mcp

### Prompt

> genial, crea un documento en todas las ramas asociadas a mis implementaciones explicando que se implemento y como, estos son archivos exclusivos de las ramas y no deben llegar a main

### Salida

Se creó `IMPLEMENTACION_RAMA_CREDENCIALES_SDK.md` con alcance, implementación, validación y pendientes de esta rama. El documento indica que debe excluirse del resultado de integración a main.

## 2026-11-02T23:38:04Z · saulchoque · Codex / gpt-6.1-sol

- **Sesión:** n/d
- **Rama:** feat/shared-core-contracts
- **Repositorios:** tilcai-core, tilcai-infrastructure, tilcai-sdk, tilcai-mcp, tilcai-web, documentation

### Prompt

> Genial, entonces centralizemos los mejores canditados y formalizemos core para usarse como dependencia en los otros repositorios. Realiza las modificaciones correspondientes en core y los repositorios afectados

### Salida

Core 0.1.0 compila contratos compartidos con entradas ESM/CJS y tipos; los consumidores sustituyen espejos por dependencias externas. Se centralizaron monitor, tipos API/redes y aritmética exacta, preservando adaptadores y políticas experimentales. Se actualizaron README y docs/CORE_INTEGRATION.md (o el documento de centralización en documentation). Validación local: Core 33, backend 212, SDK 86, MCP 7 y web 108 tests; typecheck/builds y smoke de paquetes/Docker. Sin publicación de paquetes ni despliegues.

## 2026-11-02T23:38:04Z · saulchoque · Codex / gpt-6.1-sol

- **Sesión:** n/d
- **Rama:** feat/shared-core-contracts
- **Repositorios:** tilcai-core, tilcai-infrastructure, tilcai-sdk, tilcai-mcp, tilcai-web, documentation

### Prompt

> no te olvides de actualizar la documentacion de los proyectos afectados

### Salida

Core 0.1.0 compila contratos compartidos con entradas ESM/CJS y tipos; los consumidores sustituyen espejos por dependencias externas. Se centralizaron monitor, tipos API/redes y aritmética exacta, preservando adaptadores y políticas experimentales. Se actualizaron README y docs/CORE_INTEGRATION.md (o el documento de centralización en documentation). Validación local: Core 33, backend 212, SDK 86, MCP 7 y web 108 tests; typecheck/builds y smoke de paquetes/Docker. Sin publicación de paquetes ni despliegues.

## 2026-11-03T03:21:59.067473+00:00 · saulchoque · Codex

- **Sesión:** n/d
- **Rama:** feat/shared-core-contracts
- **Repositorios:** tilcai-core-integration, tilcai-sdk, tilcai-mcp, tilcai-web-core, documentation, tilcai-core

### Prompt

> realiza las migraciones necesarias para consumir el paquete privado

### Salida

Migrados infraestructura, SDK, MCP y web al alias npm:@tilcai/core@0.1.0 con locks de integridad y autenticación por entorno. CI usa GITHUB_TOKEN; Docker recibe npmrc como secreto BuildKit y elimina el checkout privado de Core. README, guías y documentación central actualizados. Pasan 212/86/7/108 tests, typechecks, builds y smoke SDK ESM/CJS; imagen Docker compilada e import comprobado sin archivos de credenciales. Queda verificar/conceder Read por repositorio en Manage Actions access, sin API pública disponible para automatizarlo. Sin push, merge ni despliegue.

## 2026-11-03T04:34:36.967813+00:00 · saulchoque · Codex

- **Sesión:** n/d
- **Rama:** merge/shared-core-to-main
- **Repositorios:** Core, infraestructura, SDK, MCP, documentación

### Prompt

> genial, ahora realiza merges a main de los repos modificados (menos web)

### Salida

Preparación e integración mediante PR de contratos Core y consumo privado en main; web excluido. Documentos exclusivos de ramas SDK/MCP excluidos del merge. Validación mediante checks CI de cada PR y seguimiento de despliegue infraestructura.


## 2026-11-03T13:55:48Z · OmarQV · Codex (GPT-6; variante no expuesta)

- **Sesión:** n/d
- **Rama:** main
- **Repositorios:** espacio raíz Stellar Elite y los ocho repositorios TilcAI; dentro de este repositorio solo se añade este registro de revisión.
- **Fecha:** hora de registro UTC; la hora exacta de recepción del prompt no está expuesta.

### Prompt

> Necesito que obtengas el contexto del proyecto.
>
>
>
> - Revisa todo excepto: [2_BOOTCAMP](2_BOOTCAMP/) , [tilcai-telegram-bot_respaldo_v0.1_2026-10-09](1_PROYECTO/IDEA-PROJECT/tilcai-telegram-bot_respaldo_v0.1_2026-10-09/)&#x20;
> - En [TilcAI](1_PROYECTO/IDEA-PROJECT/TilcAI/) están los repositorios
>
>
>
> Revisa los repos, issues de tilcai para que sumes mas contexto y documentalo en un archivo .md para que sirva para que recuerdes y vayas agregando lo que vayamos a realizar.

### Salida

Creé [CONTEXTO_PROYECTO.md](<C:/Users/OMAR/Documents/OMAR/2026 ACTIVIDADES/23. STELLAR-ELITE/CONTEXTO_PROYECTO.md>) con arquitectura, estado de los ocho repositorios, 18 issues abiertas, PR, discrepancias y pendientes.

También configuré `AGENTS.md` para que futuras sesiones lo lean y actualicen su bitácora. Respeté ambas carpetas excluidas.


## 2026-12-02T06:05:35Z · SaulChoque · Codex (GPT-6)

- **Sesión:** n/d
- **Rama:** main
- **Repositorios:** TilcAI/tilcai-core; Optus-development-team/tilcai-infrastructure; Optus-development-team/tilcai-sdk

### Prompt

> una vez implementado y testeado haz la PR y, publica, fija la referencia en los forks y notifica a JHAMILCALI

### Salida

Listo:

- [PR Core #10](https://github.com/TilcAI/tilcai-core/pull/10) creada.
- **Core 0.2.0 publicado** mediante el [workflow oficial](https://github.com/TilcAI/tilcai-core/actions/runs/46822191930).
- Referencia exacta fijada en `main` de ambos forks; PR de retorno: [Infrastructure #76](https://github.com/TilcAI/tilcai-infrastructure/pull/76) y [SDK #2](https://github.com/TilcAI/tilcai-sdk/pull/2).
- [JHAMILCALI notificado](https://github.com/TilcAI/tilcai-core/pull/10#issuecomment-7336819500).

Pruebas: **58 Core, 325 Infrastructure y 87 SDK** correctas; SDK también probado con Node 20 y 22. CI de Core e Infrastructure correcto; el CI del SDK omite PR externas por su configuración.

Queda pendiente la revisión conjunta de fixtures con INF-00. Las PR y las issues siguen abiertas.
