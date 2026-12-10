# Rediseñar el formulario de registro de Tote

La conversión del registro pasó del 52% al 61%, por encima del objetivo del 60%.

_Rol_

Diseñadora UX júnior

_Equipo_

UX, Producto, Desarrollo, BI, Captación

_Herramientas_

Figma, UserZoom, FullStory, Mixpanel

_Fechas_

2022

Ver el prototipo (móvil)

## El reto

Había dos formularios de registro en producción, y cada uno se mostraba a la mitad de los nuevos visitantes: uno de varias páginas, con una pregunta por pantalla, y otro de una sola página. El de una página convertía algo mejor, pero los dos estaban muy por debajo del objetivo del 60%. Junto con quien lideraba el diseño UX, escribí los guiones de test, analicé los resultados y diseñé los nuevos formularios.

## La solución

Rediseñé los dos formularios con los datos de la cuenta primero, para que quien ya tiene cuenta lo descubra enseguida. Los requisitos de la contraseña aparecen ahora antes de empezar a escribir. Después hicimos un test A/B de una sola página frente a tres pasos cortos, y se lanzó el formulario de tres pasos.

## Impacto

61,49%

Conversión del registro con el formulario de tres pasos, frente al 52,27% anterior y por encima del objetivo del 60%

40 → 3 s

Tiempo medio hasta que quien ya tiene cuenta lo descubre

## Punto de partida

Cuando empezó el proyecto, un formulario de varias páginas y otro de una sola página llevaban dos semanas en un test A/B en web móvil y escritorio. Con cualquiera de los dos, solo terminaba el registro aproximadamente la mitad de quienes lo empezaban, muy lejos del objetivo del 60% del equipo de captación.

A. Varias páginas

50,88%

B. Una sola página

52,27%

_Objetivo: 60%_

**A. Varias páginas**

Una pregunta por pantalla, en 10 pantallas.

**B. Una sola página**

Todas las preguntas en una página, por secciones.

Los datos internos de la empresa mostraban un segundo problema: muchas personas que se registraban ya tenían cuenta y solo lo descubrían a mitad del proceso.

4/10

Personas que empezaban el registro y ya tenían cuenta

40 s

De media, hasta que quien ya tenía cuenta lo descubría

#### Goals

Del briefing

_1_

Alcanzar el objetivo de conversión del 60%

_2_

Decidir qué formato funciona mejor: una sola página o varias

Acordados con el product manager

_3_

Que registrarse sea fácil para todos, en móvil y escritorio

_4_

Mantener solo las preguntas que la cuenta necesita de verdad

## Tests con usuarios

Hice dos tests remotos no moderados en UserZoom: 12 personas en el primero y 10 en el segundo, repartidas a partes iguales entre escritorio y móvil, de 18 a 59 años. Registrarse no es algo exclusivo de las apuestas, pero todas las personas que reclutamos ya apostaban online, sobre todo en fútbol y carreras de caballos.

### Ronda 1: lo que decían frente a lo que hacían

La mitad de los participantes usó la versión de una página y la otra mitad, el antiguo formulario de varias páginas. Todos le dieron un 7 sobre 7 en facilidad, pero las grabaciones contaban otra historia.

| Qué vimos | Qué recomendé |

|---|---|

| Los requisitos de la contraseña no indicaban cuáles se cumplían | Mostrar los requisitos con claridad antes de escribir |

| 10 de 12 eligieron una opción de marketing sin darse cuenta de que era opcional | Indicar que las preferencias se pueden cambiar después en los ajustes |

| Solo 3 de 12 vieron la barra de progreso | Hacerla más visible |

| A 3 de 6 personas del formulario de varias páginas les frustró que no funcionara el autocompletado | Inclinarse por una sola página, donde el autocompletado rellena todos los campos a la vez |

### Ronda 2: tres competidores

Esta vez, los participantes se registraron en las webs reales de tres competidores británicos, cada una planteada de forma distinta.

#### 888 Sport

Tres pasos, datos personales primero

#### Ladbrokes

Tres pasos, datos de la cuenta primero

#### BetUK

Todas las preguntas en una página

| Qué vimos | Qué recomendé |

|---|---|

| La pregunta sobre la profesión de 888 Sport parecía irrelevante | Quitarla del flujo de Tote |

| 888 Sport y Ladbrokes no decían qué eran los pasos 2 y 3 | Poner nombre a cada paso |

| Ladbrokes avisaba en el paso 1 de que ya tenías cuenta | Poner primero los datos de la cuenta |

| La página única de BetUK parecía más rápida | Mantener la página única como opción y testearla |

Las opiniones se dividieron por la mitad: 5 preferían una sola página y 5, pasos. Así que diseñé los dos formatos e hicimos un test A/B para ver cuál funcionaba mejor.

## Proceso de diseño

Empecé en papel, con bocetos de tres cosas: cómo mostrar el progreso, qué va en la cabecera y cómo se pasa de un paso a otro.

**Barras de progreso**

Sirven para los dos formatos

_Barra de porcentaje fija arriba, en la página única_

_Barra de porcentaje en el formulario de varias páginas_

_Barra discreta sin porcentaje, para cualquiera de los dos_

**Indicadores de pasos**

Solo para el formulario de varias páginas

_Barras de pasos con flechas_

_Círculos numerados_

_Indicador de pasos lateral_

**Mostrar el progreso**

El formulario de tres pasos usa círculos numerados para que se vea cuántos pasos hay. La página única no tiene pasos, así que usa una barra de porcentaje fija arriba que se llena al hacer scroll.

**La cabecera**

Los primeros bocetos mantenían los botones «Join» y «Log in» en la cabecera. Un botón para registrarse no tiene sentido cuando ya te estás registrando, así que los sustituí por un botón de cerrar para que nadie se distraiga. Quien ya tiene cuenta puede iniciar sesión desde el paso 1.

**Pasar de un paso a otro**

Añadí botones con texto, «Back» y «Continue», en lugar de flechas. Una flecha sola se malinterpreta con facilidad; un texto dice exactamente qué va a pasar.

## Test de los rediseños

Después, el nuevo formulario de tres pasos y la nueva página única se enfrentaron en un test A/B en web móvil y escritorio, con tráfico real durante cuatro semanas. Los dos superaron el objetivo del 60%, pero la diferencia era demasiado pequeña para elegir un ganador. El equipo de producto, con el respaldo del de captación, eligió el formulario de tres pasos y lo monitorizó tras el lanzamiento.

A. Nuevo, de tres pasos

61,49%

B. Nueva página única

60,94%

_Objetivo: 60%_

**A. Nuevo, de tres pasos**

Tres pasos con nombre: cuenta, datos personales y marketing.

**B. Nueva página única**

Las mismas preguntas en el mismo orden, en una página.

## Qué se lanzó

El formulario de tres pasos se lanzó en web móvil y escritorio. Estos son los tres cambios que salieron de la investigación.

**Tres pasos con nombre**

Cuenta, datos personales y marketing, cada uno en su pantalla. Los pasos numerados y con nombre sustituyen a la barra de progreso que la mayoría no veía.

**Los datos de la cuenta, primero**

El correo y la contraseña van primero, así que quien ya tiene cuenta lo descubre en el paso 1, no en el 6 como en el formulario antiguo, y puede iniciar sesión desde la misma pantalla.

**Requisitos a la vista desde el principio**

Los requisitos de la contraseña aparecen bajo el campo antes de empezar a escribir, y cada uno se marca al cumplirse.

## Resultados

61,49%

Conversión del registro con el formulario de tres pasos en su test A/B de cuatro semanas, por encima del objetivo del 60%. La nueva página única llegó al 60,94%, y los formularios antiguos, al 50,88% y al 52,27%.

40 s → 3 s

Tiempo medio hasta que quien ya tiene cuenta lo descubre. Con los formularios antiguos eran 40 segundos; tras el lanzamiento, Mixpanel registró 3.

## Próximos pasos

Tras el lanzamiento, FullStory detectó rage clicks en los círculos de los pasos: la gente los pulsaba para volver atrás y no pasaba nada. Hacerlos clicables sería una mejora rápida y de poco esfuerzo, así que es lo primero que habría que revisar.

La oportunidad más grande son esas 4 de cada 10 personas que empiezan el registro cuando ya tienen cuenta. El rediseño se lo dice antes, pero no evita que empiecen. El siguiente paso es averiguar por qué acaban en el formulario de registro en vez de iniciar sesión.

## Qué aprendí

Las valoraciones no muestran dónde se atasca la gente. Todo el mundo puntuó los formularios antiguos con un 7 sobre 7, pero las grabaciones mostraban exactamente dónde fallaban. Desde entonces, siempre veo las grabaciones en lugar de fiarme de las valoraciones.

También fue la primera vez que revisé una implementación comparándola con mis diseños, y aprendí a hablar el mismo idioma que el equipo de desarrollo.

## Qué haría diferente

En el test de competidores, los participantes se registraban en webs reales, así que les pedí que usaran datos inventados y que pararan antes del último botón. Algunos siguieron igualmente. La próxima vez convertiría esa norma en un paso propio y comprobaría que se había entendido antes de empezar.

## ¿Hablamos de este proyecto?

Te cuento encantada la investigación y el diseño final. Tienes mis datos de contacto abajo.

_Proyecto anterior_

Hacer visible el progreso en Stayers Club

_Siguiente proyecto_

Repensar el multidestino de Iberia
