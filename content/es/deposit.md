# Depositar sin salir del juego

Los jugadores de casino ya pueden depositar sin salir del juego, y los que volvían a jugar tras depositar pasaron del 41% al 58%.

_Rol_

Diseñadora UX júnior

_Equipo_

Producto, Front-end, Marketing, Compliance

_Herramientas_

Figma, Miro, Google Analytics

_Fechas_

Julio – noviembre de 2024

Ver el prototipo

## El reto

Para los jugadores habituales de tragaperras, depositar en mitad del juego significaba salir de él, y solo el 41% conseguía volver. Muchos también jugaban en otras webs, así que quien salía del juego para depositar podía acabar fácilmente su sesión en otro sitio. El reto era que pudieran depositar dentro del propio juego, sin alterar su forma de jugar. Los juegos eran de otros proveedores, así que no se podía cambiar nada dentro de ellos: cada solución tenía que ir en torno al juego.

## La solución

Diseñé una barra superior fija que mantiene a la vista el saldo, las ganancias y pérdidas y el tiempo de sesión, y un menú dentro del juego con Depositar y Retirar, que se abre a pantalla completa en móvil y como panel lateral en escritorio. Los jugadores depositan desde la pantalla de depósito existente y siguen jugando, sin volver al lobby.

## Impacto

58%

Jugadores que vuelven al juego tras depositar, frente al 41% anterior

11 s

Tiempo para depositar, frente a 28 s antes

## Punto de partida

El proyecto empezó cuando el Head of Gaming compartió datos internos y señaló que la competencia permitía depositar sin salir del juego. En nuestra web, depositar obligaba a salir, y la mayoría de quienes salían no volvían, así que dejaban de jugar y de gastar.

Qué queríamos mejorar

Jugadores que vuelven al juego tras depositar

41%

Tiempo para depositar

28 s

Qué tenía que cumplir la solución

Funcionar dentro de cualquier juego, en escritorio y móvil

Ofrecer los mismos métodos de pago que el resto de la web

Devolver el juego, y cualquier ronda de bonificación, justo donde el jugador lo dejó

Aplicar los controles de juego responsable a cada depósito (límites, autoexclusión temporal y un paso de confirmación)

_El juego original en curso: no había forma de depositar sin salir de él._

## Encuesta a jugadores

Con Marketing, lancé una encuesta mensual a jugadores activos en los últimos 12 meses. Era una encuesta general sobre la web, sin preguntas sobre depósitos, pero depositar durante el juego salía una y otra vez en los comentarios.

88%

De los comentarios negativos trataban sobre depositar durante el juego

## Para quién diseñé

Me centré en los jugadores habituales y fieles que depositaban durante el juego.

### El jugador habitual

Juega casi todos los días, hace depósitos pequeños para mantener una ronda de bonificación y también juega en otras webs.

_Adaptado de un user persona interno y confidencial, y de un mes de la encuesta a jugadores_

### 57%

jugaba a diario o varias veces por semana

### 65%

depositaba menos de 50 £ al mes

Frustraciones

- No hay forma de depositar dentro del juego

- Salir del juego hace perder el progreso

- Quedarse sin saldo obliga a abandonar el juego

## Auditoría del customer journey

Para ver dónde se rompía la sesión, seguí al jugador habitual paso a paso, desde que decide depositar hasta que vuelve al juego. Su estado de ánimo empeoraba en cada paso y, al final, el juego se había reiniciado.

Etapa

Jugar a una tragaperras

Salir del juego

Buscar la página de depósito

Añadir saldo

Volver al juego

Objetivos

- Seguir jugando sin interrupciones

- Añadir dinero para seguir jugando

_Depositar dinero en su cuenta_

_Encontrar rápido dónde depositar_

_Añadir saldo y volver al juego_

_Seguir donde lo dejó_

Acciones

_Juega a una tragaperras en la web_

_Sale del juego para depositar_

_Busca la pantalla o el botón de depósito_

- Elige el importe

- Confirma la operación

- Va a la página principal de Juegos

- Busca el juego y lo vuelve a abrir

Puntos de dolor

_No se puede depositar dentro del juego_

_No hay una salida clara. Hay que usar el botón Atrás del navegador en escritorio o el del pie de página en móvil._

_El depósito está fuera del juego_

_–_

- Tiene que volver a buscar el juego

- La sesión se reinicia. Se pierden el contexto y el balance de la sesión

Puntos de contacto

- Tragaperras

- Botón Atrás del navegador

- Pie de página en móvil

- Página principal de Juegos

- Barra de navegación superior

- Panel «My Account»

- Flujo de depósito

- Página principal de Juegos

- Tragaperras

Emoción

_Concentrado_

_Interrumpido_

_Buscando_

_Aliviado, pero con recelo_

_Frustrado_

## Análisis de la competencia

Comparé cómo gestionan los operadores británicos los depósitos durante el juego, en web móvil y escritorio: ¿se puede depositar sin salir del juego? ¿Cuántos toques hacen falta?

#### Paddy Power

Depósito en el menú del juego

#### William Hill

Botón de depósito en la barra inferior

#### Bet365

Depósito en la cabecera de la web

| Operador | Toques | Qué destacaba |

|---|---|---|

| Paddy Power | 2 | Un botón de menú que abre Depositar y Retirar, el saldo y los juegos recientes |

| William Hill | 1 (2 desde el menú) | Un botón de depósito en la barra inferior, y otro dentro del menú, junto a sugerencias de juegos |

| Bet365 | 1 | Sugerencias de juegos dentro del juego |

| Tote | – | Sin depósito dentro del juego: había que salir para depositar |

## Proceso de diseño

Empecé en papel con tres imprescindibles: depositar, salir y sugerencias de otros juegos. Los juegos eran de otros proveedores, así que no se podía cambiar nada dentro de ellos. Todo tenía que ir en torno al juego, en web móvil y escritorio.

_Boceto_

_Wireframe: el botón de depósito de la barra superior se quitó después_

**Depositar desde el menú**

Mi wireframe tenía el depósito en la barra superior además de en el menú, a un toque, como en William Hill y Bet365. El Head of Gaming también quería que los jugadores descubrieran otros juegos, así que el depósito se quedó solo en el menú, junto a las sugerencias de juegos. Un bottom sheet no habría funcionado en escritorio.

**El saldo, siempre a la vista**

Algunos juegos mostraban el crédito del jugador y otros no, así que el saldo va en la barra superior, siempre visible.

**Menú a la derecha en escritorio**

El menú se abre a la derecha, donde ya se abren la pantalla de depósito y «My Account», así que resulta familiar.

## Qué se lanzó

La barra superior y el menú del juego se lanzaron en web móvil y escritorio. Con poco tiempo de desarrollo disponible, mantuvimos la pantalla de depósito existente para lanzar antes.

**El recorrido completo**

Abrir el menú, depositar y seguir jugando, sin salir del juego.

Ver el prototipo

**Una barra superior fija**

El saldo, las ganancias y pérdidas y el tiempo de sesión quedan a la vista sobre el juego, para que el jugador sepa siempre cómo va.

**Un menú dentro del juego**

Con un toque se abre un menú a pantalla completa en móvil, o un panel a la derecha en escritorio. Muestra el saldo con Depositar y Retirar, además de los juegos recientes y los más populares, para que nadie tenga que volver al lobby.

## Test del rediseño

Comparamos el recorrido de depósito antiguo con el rediseño: tráfico repartido al 50% durante ocho semanas, en web móvil y escritorio. Medimos cuántos jugadores volvían al juego tras depositar y cuánto tardaban en depositar.

**A. Recorrido antiguo**

Los jugadores salen del juego para depositar y pierden la sesión.

_Juego_

_→_

_Salir_

_→_

_Buscar depósito_

_→_

_Depositar_

_→_

_Buscar juego_

_Casi todo el recorrido ocurre fuera del juego._

**B. Rediseño**

Los jugadores depositan sin salir del juego.

_Juego_

_→_

_Menú del juego_

_→_

_Depositar_

_→_

_De vuelta al juego_

_Todos los pasos ocurren dentro del juego._

## Resultados

58%

Jugadores que vuelven al juego tras depositar, frente al 41% antes del test.

11 s

Tiempo para depositar, frente a 28 s antes del test.

Las dos cifras salen de Google Analytics, comparadas con el punto de partida antes del test.

## Próximos pasos

Entrevistar a jugadores sobre los cambios lanzados, con la aprobación de Compliance acordada desde el principio, y hacer seguimiento de la retención para ver si las mejoras se mantienen.

Cuando haya tiempo de desarrollo, rediseñar la pantalla de depósito para que forme parte del mismo flujo que la nueva barra superior y el menú.

## Qué aprendí

Hasta entonces solo había diseñado para hípica, así que tuve que conocer rápido a un público nuevo. El casino va a un ritmo completamente distinto: una apuesta a una carrera puede tardar minutos en resolverse, mientras que una ronda de juego dura segundos y la siguiente empieza enseguida. Aprendí a no dar por hecho que los clientes de un producto se comportan como los de otro, ni siquiera dentro de la misma empresa.

## Qué haría diferente

Hablar con clientes que juegan con dinero real requiere la aprobación de Compliance, así que, para avanzar rápido, trabajamos con los datos de la encuesta. La próxima vez conseguiría esa aprobación al arrancar el proyecto, para que las entrevistas guíen el diseño desde el primer día.

## ¿Hablamos de este proyecto?

Te enseño encantada el prototipo, la investigación y el test A/B. Tienes mis datos de contacto abajo.

_Proyecto anterior_

Repensar el multidestino de Iberia

_Siguiente proyecto_

Hacer visible el progreso en Stayers Club
