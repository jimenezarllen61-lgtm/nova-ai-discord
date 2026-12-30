# NOVA AI DISCORD

Asistente oficial de NOVA con dos proveedores de IA: OpenAI como motor principal y Google Gemini como respaldo configurable.

## Comandos
- `/ask pregunta:<texto>`: consulta a NOVA AI.
- `/ayuda`: muestra las instrucciones.
- `/ask motor:openai|gemini|auto`: permite seleccionar proveedor o usar el modo automático.

## Seguridad
No subas tokens ni claves al repositorio. Configura `DISCORD_TOKEN`, `DISCORD_CLIENT_ID`, `OPENAI_API_KEY` y `GEMINI_API_KEY` como variables secretas en el entorno de ejecución.

## Estado
Base inicial del bot. Requiere credenciales privadas y un servicio de alojamiento para permanecer conectado a Discord.
