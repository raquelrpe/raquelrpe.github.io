# Hacer visible el progreso en Stayers Club

Ayudar a los clientes de hípica a ver si sus apuestas cuentan para el programa de fidelización semanal de Tote

_Rol_

Diseñadora UX/UI

_Equipo_

UX, Producto, Ingeniería, Marketing, Compliance

_Herramientas_

Figma, Google Analytics, Miro, UserTesting, FullStory

_Fechas_

Marzo – diciembre de 2024

_Ver el prototipo_

## El reto

Stayers Club era el programa de fidelización semanal de Tote para las carreras de caballos. Los clientes se inscribían, hacían seis apuestas válidas en una semana y recibían crédito en apuestas gratis la semana siguiente. Pero, una vez inscritos, nada en el recorrido mostraba su progreso. No sabían si sus apuestas contaban, así que algunos apostaban de más o contactaban con Atención al Cliente para comprobarlo.

## La solución

Llevé el progreso al lugar donde los clientes apuestan. Un indicador en la parte superior del boleto muestra cuántas apuestas válidas llevan y cuántos días les quedan esa semana, y un check de Stayers Club junto a «Place Bet» indica si la apuesta contará. El recibo de la apuesta les avisa en cuanto cumplen los requisitos. También reduje la página de la promoción a un tercio de su longitud en web móvil.

## Impacto

83%

Menos consultas del tipo «¿Ha contado mi apuesta?» por cliente inscrito

≈1/3

La longitud de la página de la promoción en web móvil, frente a la original

## Punto de partida

Para el negocio, Stayers Club funcionaba. Los datos internos de Tote mostraban que los clientes que se inscribían y cumplían los requisitos eran los que más ingresos generaban por cliente activo. Pero, una vez inscritos, no les resultaba fácil saber cómo iban.

8%

De los clientes inscritos contactaron con Atención al Cliente para comprobar sus apuestas

Media de enero a marzo de 2024

Los stakeholders nos pidieron mejorar el recorrido, con el objetivo de aumentar un 10% los clientes que se inscribían y cumplían los requisitos. Eso nos dejó dos preguntas:

**1.**

**¿Cómo podríamos conseguir que se inscribieran los clientes que podían hacerlo?**

**2.**

**¿Cómo podríamos asegurarnos de que quienes se inscriben saben que sus apuestas cuentan?**

Solo se lanzó el trabajo de la segunda pregunta, así que este caso de estudio se centra en él.

## Auditoría del customer journey

Audité el recorrido original y vi que, una vez inscrito, al cliente no le cambiaba nada. No había progreso ni ninguna señal de que una apuesta hubiera contado para el programa.

La página de la promoción que explicaba el programa era larga y estaba llena de texto, así que hasta las reglas costaba consultarlas.

Al no saber si una apuesta había contado, algunos clientes apostaban de más para asegurarse, contactaban con Atención al Cliente o repasaban su historial de apuestas contando cuáles eran válidas. Para el negocio, eso suponía consultas evitables y apuestas de más que ayudaban a los ingresos a corto plazo de una forma que no era buena para los clientes.

_El recorrido original en web móvil, desde el banner de la página de inicio y la inscripción hasta hacer una apuesta válida._

## Otros programas de fidelización

Empecé viendo cómo muestran el progreso otros programas de fidelización, dentro y fuera de las apuestas. Destacaron tres cosas. Sky Bet Club deja claro el objetivo y muestra el progreso en el propio boleto, Asda te dice cuánto te falta y cuánto tiempo queda, y la tarjeta de sellos de Costa se va llenando hacia una recompensa que puedes ver.

#### Sky Bet Club

Objetivo, progreso y días restantes, en el propio boleto

#### Asda

Una barra por segmentos y «3 days left» muestran a la vez el progreso y la urgencia

#### Costa

Una tarjeta de sellos numerada que se llena hacia una recompensa visible

## Proceso de diseño

Hice bocetos para web móvil y escritorio a la vez y después resolví cómo debía verse el progreso y dónde debía estar.

_El banner de Marketing, donde cada recompensa ya era un anillo_

_Boceto_

_Wireframe_

_Diseño testeado_

**Anillos, no una barra de progreso**

Una barra de progreso era la opción obvia, pero los banners de Marketing ya mostraban cada recompensa como un anillo. Convertirlos en indicadores en tiempo real mantuvo el programa reconocible y fiel a la marca.

**El progreso, dentro del boleto**

Los clientes ven su progreso justo cuando apuestan, y se actualiza al momento. Funciona en web móvil y en escritorio, como el Club de Sky Bet.

**Validación del importe**

Un check verde indica si una apuesta contará antes de hacerla, para que los clientes no tengan que adivinarlo.

## Test con clientes

Antes del desarrollo, hice un test de usabilidad no moderado con siete clientes que ya usaban otros programas de fidelización. En cuatro tareas con pensamiento en voz alta, se inscribieron, hicieron apuestas válidas y explicaron qué esperaban ganar.

_El indicador tal y como se testeó, con chevrons en el anillo. Los participantes los malinterpretaron, así que el importe de la recompensa pasó a ser el elemento principal._

| Dónde se atascaron | Qué cambié |

|---|---|

| El banner del recibo se veía tarde | Añadí un mensaje claro cuando el cliente cumple los requisitos: «🎉 You have qualified to receive £x Stayers Credit!» |

| Los chevrons del anillo se malinterpretaban | Hice del importe de la recompensa el elemento principal y reduje los chevrons |

| Varios esperaban el crédito de 2 £ y el de 5 £, no solo la recompensa más alta | El mismo mensaje indica el importe exacto, así que debería quedar claro qué recompensa recibirán |

| No quedaba claro qué es Stayers Credit ni dónde usarlo | No se cambió. Se dejó en segundo plano, y FullStory mostró después la misma confusión |

Los cambios se lanzaron, pero no hubo tiempo de volver a testearlos antes de la entrega a desarrollo.

## Qué se lanzó

**Progreso siempre visible**

El progreso está donde los clientes apuestan. Un indicador en la parte superior del boleto muestra cuántas apuestas válidas llevan y cuántos días quedan, y un check de Stayers Club junto a «Place Bet» indica si la apuesta contará. El mismo check aparece en el recibo de la apuesta y en «Open bets».

Quería que los clientes se sintieran seguros con sus apuestas, no presionados para apostar de más.

_Ver el prototipo_

**Toda la información, en un solo sitio**

La página de la promoción rediseñada empieza con las tres recompensas y los pasos para conseguirlas, y las condiciones van plegadas en acordeones al final. En web móvil mide más o menos un tercio de lo que medía, así que los clientes ven lo esencial sin tener que bajar por todo el texto legal.

_Ver el prototipo_

**Siempre la recompensa correcta**

Cada recompensa tiene su propio anillo, que se llena con cada apuesta válida. Cuando un cliente alcanza una recompensa más alta, sustituye a la anterior, así que el indicador siempre muestra lo que va a recibir de verdad. Después del test, añadí un mensaje en el recibo de la apuesta que lo confirma al momento.

_Ver el prototipo_

**El recorrido completo**

Desde que el cliente se inscribe hasta que el recibo le confirma la recompensa.

_Ver el prototipo_

## Resultados

El rediseño se lanzó en escritorio y web móvil en julio de 2024. Los clientes ya podían ver por sí mismos si sus apuestas contaban, y muchos menos necesitaron contactar con Atención al Cliente. Así medí el éxito, ya que el objetivo de inscripciones correspondía a la parte que no se lanzó.

83%

Menos consultas del tipo «¿Ha contado mi apuesta?» por cliente inscrito

_Ago.–oct. 2024 frente a ene.–mar. 2024_

## Tras el lanzamiento

De octubre a diciembre de 2024, revisé grabaciones de sesión en FullStory para ver cómo usaban los clientes el nuevo recorrido. Destacaron tres problemas.

_La web en producción, noviembre de 2024: el banner de inscripción (1) y el indicador comprimido (2)._

1

2

|  | Qué vi | Qué recomendé |

|---|---|---|

| 1 | El banner seguía invitando a inscribirse a clientes que ya lo estaban, y eso les confundía | Sustituir el banner, para los clientes inscritos, por algo que les sea útil |

| 2 | Con más zoom, el indicador del boleto no se adaptaba, así que el texto ocupaba varias líneas y comprimía los anillos | Trabajar de cerca con desarrollo para revisar el indicador en cada breakpoint |

| – | Costaba encontrar información sobre el propio programa, como dónde se podía usar Stayers Credit | Explicar con más claridad en la página de la promoción cómo funcionan el programa y Stayers Credit |

También recomendé que fuera más fácil encontrar Stayers Club e inscribirse. Compartí todo esto con el equipo, pero Tote desactivó Stayers Club antes de que se hiciera nada.

## Qué aprendí

Los datos zanjan debates que las opiniones no pueden. Los datos de Tote, los tests y las grabaciones de sesión convirtieron lo que el equipo «ya sabía» en pruebas, y respaldaron un progreso siempre visible.

También me demostró que los objetivos de negocio y las necesidades de los clientes no tienen por qué competir. Lo que era más claro para los clientes también era mejor para el negocio.

## Qué haría diferente

Pasé demasiado tiempo diseñando a partir de suposiciones internas antes de mirar los datos, y algunos conceptos iniciales, como listar cada apuesta válida o avisar a los clientes cuando apostaban importes bajos, necesitaban un trabajo de back-end que no era viable para un MVP. La próxima vez validaría primero el problema con datos reales de clientes, comprobaría la viabilidad con ingeniería antes del diseño en alta fidelidad y insistiría en que los problemas detectados en los tests, como la confusión sobre Stayers Credit, se resolvieran antes del lanzamiento.

## ¿Hablamos de este proyecto?

Te cuento encantada la investigación, los diseños y los resultados. Tienes mis datos de contacto abajo.

_Proyecto anterior_

Depositar sin salir del juego

_Siguiente proyecto_

Rediseñar el formulario de registro de Tote
