# Sincronizar la familia (gratis, con Firebase)

Así los teléfonos de la familia comparten perfiles, puntos, garaje, logros, la clasificación y la Sunday Cup. Si alguien borra la app, recupera todo al volver a unirse con el código.

Coste: 0 kr. El plan gratuito de Firebase (Spark) no pide tarjeta y da de sobra para una familia.

## Parte 1: crear el proyecto (lo hace Valeria, una sola vez, unos 10 minutos)

Mejor en un ordenador. En iPhone: abre Safari, pulsa **aA** en la barra de direcciones y elige **Solicitar sitio web de escritorio**.

1. Abre **console.firebase.google.com** y entra con la cuenta de Google de tu correo nuevo del proyecto. Si ese correo no es de Gmail, crea una cuenta de Google con él: "Crear cuenta" → "Usar mi dirección de correo actual".
2. Pulsa **Crear un proyecto** (o "Comenzar"). Nombre: `korkort-family`. Desactiva Google Analytics (no hace falta). Pulsa **Crear proyecto**.
3. En el menú de la izquierda: **Authentication** → **Comenzar** → pestaña **Método de acceso** → **Anónimo** → actívalo → **Guardar**.
4. En el menú de la izquierda: **Firestore Database** (puede estar dentro de "Bases de datos y almacenamiento") → **Crear base de datos**.
   - Si pregunta la edición, elige **Standard**.
   - Ubicación: **eur3 (Europe)** o **europe-north1 (Finlandia)**.
   - Modo: **producción**. Pulsa **Crear**.
5. Dentro de Firestore, abre la pestaña **Reglas**. Borra todo lo que hay y pega el texto del archivo `firestore.rules` (está más abajo). Pulsa **Publicar**.
6. Pulsa el engranaje ⚙ (arriba a la izquierda) → **Configuración del proyecto**. Baja hasta **Tus apps** y pulsa el icono **</>** (Web). Apodo: `korkort web`. No marques Hosting. Pulsa **Registrar app**.
7. Aparece un bloque que empieza por `const firebaseConfig = {`. Cópialo entero y envíaselo a Claude. Esos valores no son secretos: la protección la dan las reglas y el código familiar.

## Parte 2: conectar los teléfonos (cuando Claude te confirme que está activado)

1. En **un solo teléfono** (por ejemplo el tuyo): pestaña **Yo** → **Teléfonos de la familia** → **Crear familia**. Aparece un código de 16 letras y números.
2. En cada uno de los otros teléfonos: **Yo** (o la pantalla de perfiles) → **Teléfonos de la familia** → **Tengo un código familiar** → escribe el código.
3. Si un teléfono ya tenía progreso, se une al perfil con el mismo nombre o se coloca en un hueco libre. No se pierde nada.

Comparte el código solo con la familia. Quien tenga el código puede ver el progreso de la familia.

## Qué se guarda en la nube

Solo lo que la app necesita: nombre o apodo de cada perfil, color, idioma, puntos, niveles, coche, logros, estadísticas de preguntas y los premios familiares. No hay correos, fotos ni teléfonos. Podéis usar apodos en lugar de nombres reales.

## Las reglas (archivo `firestore.rules`)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /families/{fam}/docs/{doc} {
      allow read: if request.auth != null && fam.matches('^[A-Z2-9]{16}$');
      allow create, update: if request.auth != null
        && fam.matches('^[A-Z2-9]{16}$')
        && doc in ['p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'fam']
        && request.resource.data.keys().hasOnly(['p', 't'])
        && request.resource.data.p is string
        && request.resource.data.p.size() < 300000
        && request.resource.data.t is int;
    }
  }
}
```

## Para quien programe (ChatGPT u otra persona)

- La configuración va en `firebase-config.js` (`window.KF_FIREBASE = { ... }`). Con `null`, la app guarda solo en el teléfono.
- Datos: `families/{código}/docs/{p0..p5, fam}`, cada documento `{ p: JSON, t: hora }`. La lógica está en `core.js` (Sync, merge, resetProfile).
- La fusión solo suma progreso (máximos). "Empezar de cero" guarda `rz` (hora del reinicio): gana el reinicio más reciente, y solo afecta a ese perfil.
- Si cambias archivos, sube `VERSION` en `sw.js`.
