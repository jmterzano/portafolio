# Juan Matías Terzano - Portfolio v2

Portfolio bilingüe construido con React y Vite, listo para publicarse en Netlify. El diseño es dark-first, responsive y accesible, con una experiencia central llamada **Mini Juan**: un asistente virtual basado exclusivamente en información profesional pública y aprobada.

## Desarrollo local

```bash
npm install
npm run dev
```

Durante `npm run dev`, Mini Juan funciona automáticamente en **modo demo local**. Sus respuestas se generan desde `shared/professionalProfile.js`, por lo que no usa ni expone una API key.

## Verificaciones

```bash
npm run lint
npm test
npm run build
```

## Contenido editable

Toda la información profesional visible y el contexto de Mini Juan están centralizados en:

```text
shared/professionalProfile.js
```

Actualizar ese archivo modifica las versiones en español e inglés y el conocimiento aprobado del asistente. No agregues allí información privada, secretos, datos de contacto no públicos ni afirmaciones no verificadas.

## Mini Juan en vivo

La Function está en `netlify/functions/mini-juan.mjs` y se publica en `/api/mini-juan`.

Antes de habilitar el modo en vivo, configurá estas variables desde **Netlify > Project configuration > Environment variables**, con scope **Functions**:

| Variable | Obligatoria | Uso |
| --- | --- | --- |
| `OPENAI_API_KEY` | Sí | Credencial de OpenAI. Nunca usar el prefijo `VITE_`. |
| `OPENAI_MODEL` | Sí | Un modelo de texto económico disponible en tu proyecto de OpenAI. |
| `MINI_JUAN_MAX_REQUESTS_PER_HOUR` | No | Límite por visitante y por hora dentro de una instancia cálida de la Function. Predeterminado: `12`; el código lo acota entre 1 y 30. |
| `MINI_JUAN_MAX_OUTPUT_TOKENS` | No | Límite por respuesta. Predeterminado: `360`; el código lo acota entre 80 y 500. |
| `MINI_JUAN_ENABLE_MODERATION` | No | `true` por defecto; modera la entrada antes de generar una respuesta. |
| `MINI_JUAN_DEMO_MODE` | No | Usar `true` solo para un deploy de demostración sin consumir la API. |
| `MINI_JUAN_RATE_SALT` | Recomendado | Valor aleatorio privado usado para seudonimizar el identificador de rate limit. |

Copiá `.env.example` como `.env.local` solo para desarrollo local. Nunca subas ese archivo ni una API key al repositorio.

La Function exige origen permitido, limita el payload, recorta historial y salida, bloquea patrones frecuentes de prompt injection, no persiste conversaciones y solicita moderación de entrada. Su rate limit reside en memoria de cada instancia cálida: es una capa de fricción, no un límite distribuido absoluto. En producción, configurá `MINI_JUAN_RATE_SALT` con un valor aleatorio privado y un **hard spend limit** en el proyecto de OpenAI; ese tope es el control de gasto definitivo incluso si un visitante intenta abusar del endpoint.

## Flujo de despliegue

1. Conectá el repositorio a Netlify.
2. Verificá que el build use `npm run build` y publique `dist`.
3. Creá primero un Deploy Preview para la rama `feature/portfolio-v2`.
4. Añadí las variables de Functions solo cuando quieras habilitar Mini Juan en vivo.
5. Revisá el preview en español, inglés y mobile antes de aprobar producción.

`netlify.toml` agrega cabeceras de seguridad y configura el directorio de Functions. Las variables sensibles no se declaran ahí porque Netlify solo las expone a Functions cuando se cargan desde su UI, CLI o API.
