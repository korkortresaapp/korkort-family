# Körkort Family — colaboración y auditoría [ChatGPT]

Fecha: 2026-12-13. Aplicación: https://korkortresaapp.github.io/korkort-family/

## Alcance
Documentación visual y funcional exclusivamente en chatgpt-audit. No escribir en main, no desplegar, no cambiar permisos ni generar costes. Conservar código, datos, identificadores y funcionalidades. Este documento es público: no incluir datos familiares ni detalles de seguridad; estos se tratan por separado.

## Observaciones iniciales
La revisión anterior del código encontró una PWA modular con tres idiomas, perfiles, niveles, recompensas, garaje, ejercicios animados, simulacro y competición familiar. No se recomienda reconstruirla. En la rama de colaboración, el commit ac45556aca0ad1a586e8f0a45b14ce6b73c7e22b ya incluye seis lotes adicionales de preguntas y un lote de señales, cargados por index.html. La ampliación está en marcha; no utilizar la cifra inicial de 80 como total actual. Falta validar en ejecución y contar el banco completo sin duplicados. No se ha comprobado que la versión publicada coincida con esta rama ni se ha probado Safari iPhone directamente.

## Prioridades propuestas
| Prioridad | Mejora | Criterio de aceptación |
|---|---|---|
| P1 | Aprendizaje | Clasificar preguntas por las cinco áreas oficiales, mantener IDs estables, fuentes y fecha de revisión; revisar traducciones y distractores. |
| P1 | Simulacro | Muestreo equilibrado por materia, 70 preguntas/65 puntuables/52 aciertos/50 minutos; verificar formato vigente con Trafikverket, navegación y entrega. |
| P1 | Repaso adaptativo | Cuaderno de errores, repaso espaciado y recomendaciones por cobertura y dominio, no solo XP. |
| P1 | Persistencia | Probar recarga, migración, cambio de idioma, modo offline y sincronización simultánea sin pérdida de progreso. |
| P2 | Home | Una acción principal: continuar aprendiendo; mostrar nivel, próxima recompensa y preparación para examen como indicadores distintos. |
| P2 | Diseño | Volante blanco estilizado con check de aprobado, degradado morado-turquesa, texto Körkort Family discreto; preservar los temas personalizados. |
| P2 | Accesibilidad | Contraste, botones táctiles de al menos 44 px, safe areas, texto ampliado y reducción de movimiento; probar en iPhone. |
| P2 | Contenido visual | Ampliar señales verificadas, cruces, escenas de riesgo y vídeos educativos enlazados con fuentes autorizadas. |
| P3 | Familia | Retos desde dispositivos distintos, recompensas opcionales y registro de prácticas, sin pagos automáticos. |

## Dirección visual
Paleta propuesta (no sustituir los temas existentes): morado #7650E8, turquesa #00C9C0, menta #B6F7D6, fondo #F6F4FC, texto #30234E. Pantalla inicial: cabecera compacta con marca y perfil; saludo; tarjeta de ruta con progreso y botón principal; preparación por materia; accesos a teoría, laboratorio, examen y familia; próxima recompensa; navegación inferior existente. No mostrar porcentajes de preparación sin datos suficientes. No incluir datos ficticios como estadísticas reales.

## Coordinación con Claude
Antes de implementar, comprobar el último estado de la rama y evitar duplicar cambios existentes. Priorizar aprendizaje efectivo sobre elementos decorativos. Documentar cada entrega con archivos afectados, pruebas, resultados y pendientes. No fusionar a main ni publicar desde esta rama sin autorización. Mantener compatibilidad con los tres idiomas y las versiones anteriores de progreso.

Fuentes de revisión: index.html, questions.js, questions-b1.js a questions-b6.js, signs.js, signs-b3.js, home.js, learn.js, play.js, core.js, family.js, styles.css, sw.js. Referencias educativas: https://www.trafikverket.se/ y https://www.transportstyrelsen.se/ .

[ChatGPT]
