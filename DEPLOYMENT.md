# Despliegue de NOVA AI DISCORD

NOVA AI DISCORD es un bot de Discord que mantiene una conexión Gateway. Debe ejecutarse como **servicio continuo / worker**, no como una función serverless que se apaga al terminar una petición.

## Estado previo

- La compilación TypeScript está verificada en GitHub Actions.
- El repositorio incluye un Dockerfile para proveedores que aceptan despliegues Docker.
- El bot todavía no está conectado ni desplegado: faltan las credenciales privadas y la configuración del proveedor de alojamiento.

## Variables de entorno

Configura estas variables en el panel privado del proveedor de alojamiento. **No las publiques en GitHub ni las envíes por el chat.**

| Variable | Obligatoria | Descripción |
| --- | --- | --- |
| `DISCORD_TOKEN` | Sí | Token privado del bot de Discord. |
| `DISCORD_CLIENT_ID` | Sí | ID de la aplicación de Discord. |
| `DISCORD_GUILD_ID` | No | ID del servidor para registrar comandos solo en ese servidor. Si se omite, se registran globalmente. |
| `OPENAI_API_KEY` | Una de las dos | Clave API de OpenAI. |
| `OPENAI_MODEL` | Si se usa OpenAI | Identificador de modelo disponible en la cuenta de OpenAI. |
| `GEMINI_API_KEY` | Una de las dos | Clave API de Google Gemini. |
| `GEMINI_MODEL` | Si se usa Gemini | Identificador de modelo disponible en la cuenta de Google AI. |
| `AI_PRIMARY_PROVIDER` | No | `openai` (predeterminado) o `gemini`. |

Debe configurarse al menos una clave de IA. Para que el modo automático tenga respaldo real, configura las dos claves y sus respectivos modelos.

## Pasos de puesta en marcha

1. Crea una aplicación en Discord Developer Portal y añade un bot.
2. Copia el token del bot en el gestor de secretos del alojamiento como `DISCORD_TOKEN`. No lo compartas públicamente.
3. Copia el Application ID como `DISCORD_CLIENT_ID`.
4. Si quieres registrar los comandos primero en un servidor de pruebas, configura su ID como `DISCORD_GUILD_ID`.
5. Crea las claves de OpenAI y/o Gemini y guárdalas en el gestor de secretos junto con los nombres de modelo válidos.
6. Despliega este repositorio usando el Dockerfile y selecciona un servicio continuo que no se suspenda cuando no haya tráfico.
7. En la consola del servicio ejecuta una sola vez `npm run register` (o el comando equivalente de registro con las mismas variables de entorno). Después inicia el servicio con `npm start`.
8. Invita el bot al servidor de Discord con los scopes `bot` y `applications.commands`. Para los comandos actuales, necesita el permiso de enviar mensajes y usar comandos de aplicación.
9. Prueba `/ayuda` y luego `/ask` en un canal donde el bot tenga permiso para responder.

## Seguridad y operación

- Nunca guardes tokens o claves en archivos versionados, mensajes, capturas ni registros.
- Si un token se expone, revócalo y genera uno nuevo desde el panel correspondiente.
- No uses el token de bot como contraseña ni como variable pública.
- Revisa los registros del servicio si el bot no inicia; los errores de configuración indican qué variable falta, pero nunca pegues aquí los valores secretos.

## Comandos

- Compilar: `npm run build`
- Registrar comandos: `npm run register`
- Iniciar: `npm start`
