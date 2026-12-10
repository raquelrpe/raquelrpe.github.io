# Spanish (Spain) terminology for the portfolio

Decisions used for the ES versions of the Homepage, Registration, Deposit on Games, Stayers Club and Iberia (Dec 2026). Spanish audit completed 10 Dec 2026; Iberia ES built 10 Dec 2026.

## Gambling terms (checked against the DGOJ and Spanish operators)
| English | Spanish | Why |
|---|---|---|
| deposit (noun / verb) | depósito / depositar | DGOJ term ("límites de depósito"); bet365, Codere, Sportium use "depositar" |
| betslip | boleto (de apuestas) | bet365 ES uses "boleto de apuestas"; Codere says "cupón" |
| qualifying bet | apuesta válida | Standard wording in Spanish promo T&Cs |
| qualify | cumplir los requisitos | |
| opt in / opted-in customers | inscribirse / clientes inscritos | |
| free bet credit | crédito en apuestas gratis | "apuesta gratis" / "freebet" both used in Spain |
| bet receipt | recibo de la apuesta | |
| loyalty scheme | programa de fidelización | |
| slots | tragaperras | Spain term (not "tragamonedas", which is LatAm) |
| bonus round | ronda de bonificación | |
| responsible gambling | juego responsable | DGOJ also says "juego seguro" |
| cooling-off | autoexclusión temporal | Nearest Spanish regulatory equivalent |
| Customer Care | Atención al Cliente | |
| horse racing (product tag) | Hípica | "apuestas hípicas" is the DGOJ category |
| Withdraw | Retirar | |
| lobby | lobby | Kept: used by Spanish casinos |

## Travel terms (Iberia case study)
| English | Spanish | Note |
|---|---|---|
| multi-city (trip) | multidestino / viaje multidestino | |
| return trip | ida y vuelta / viaje de ida y vuelta | |
| outbound / return | ida / vuelta | |
| fare | tarifa | |
| flight search engines | buscadores de vuelos | |
| date grid | cuadrícula de fechas | |
| colour-coded | con código de color | |
| fare step | paso de tarifas | |
| per person / total | por persona / total | |
| homepage | página de inicio | |
| search results | resultados de búsqueda | |
| trip-type dropdown | desplegable de tipo de viaje | |
| Meets R1 | Cumple R1 | Requirement line under each Final design feature |
| Academic concept · Not affiliated with Iberia | Concepto académico · Sin vinculación con Iberia | |

- Iberia / Skyscanner UI labels stay in English inside «»: «Change search», «Multiple journeys», «Search», «Flexible dates», «Monthly prices». Fare and class names stay as written: Basic, Optimal, Flexible, TimeFlex Plus, Economy, Business.
- Kept in English: eye tracking, benchmark, MoSCoW labels (must-have, should-have), NPS, API.
- Gaze plot → recorrido de la mirada; heatmap → mapa de calor.
- Heuristics: "reconocer antes que recordar"; "libertad del usuario".

## UX terms
- **Kept in English (normal in Spanish UX teams):** test A/B, wireframe, MVP, breakpoint, stakeholders, product manager, rage clicks, bottom sheet, chevrons, user persona, front-end, back-end, customer journey, Compliance (team name), Head of Gaming (role title).
- **brief → briefing** (Raquel's choice, 10 Dec 2026): "brief" in English, "el briefing" in Spanish (the usual term in Spain; "brief" is more common in LatAm and tool content). Alternative when the sentence is about what she was asked to do: "el encargo". Avoid "pliego de condiciones" (too formal/contractual) and "informe"/"resumen" (change the meaning). RAE/Fundéu call "briefing" an avoidable anglicism (alternatives: reunión/sesión informativa, informe), but those fit the meeting sense, not the design document.
- **Translated:** user research → investigación; usability test → test de usabilidad; unmoderated remote test → test remoto no moderado; think-aloud → pensamiento en voz alta; session replays → grabaciones de sesión; sketches → bocetos; sketch (single label) → boceto; tested design → diseño testeado; final design → diseño final; high fidelity → alta fidelidad; journey (inside case studies, as a sequence of steps) → recorrido; main journey → recorrido principal; pain points → puntos de dolor; touchpoints → puntos de contacto; mobile web → web móvil; desktop → escritorio; tracker → indicador; tick → check; handover → entrega a desarrollo; sign-up form → formulario de registro; requirement → requisito; evidence → evidencia; findings → hallazgos; key findings → hallazgos clave; research approach → enfoque de la investigación; patterns I borrowed → patrones que tomé prestados.
- **Journey audit:** "Auditoría del customer journey" (Raquel's choice). Homepage hero uses "Diseño experiencias digitales…" rather than "Diseño recorridos…", which read like designing routes.
- **testear:** kept by Raquel's choice. RAE notes it is used mostly in the Southern Cone; "probar" is the neutral alternative. Spanish UX sources (e.g. UNIR) do use "testear". Exception: CTA "Probar el prototipo".
- **clicable:** fine (from "clicar", the Spain form; LatAm prefers "cliquear").
- **Plural of test:** "tests" (RAE allows; Fundéu prefers invariable "los test"). Stay consistent.
- **"sit around the game":** "en torno al juego".
- **caso de estudio:** kept; no RAE/Fundéu guidance found; standard in Spanish UX portfolios.

## Degree
- First Class Honours = **sobresaliente** in Spain (confirmed by Raquel). Homepage ES stat: "Sobresaliente" (Heading/H2, as it doesn't fit at Big stat size) with the label "en mi grado (First Class Honours), la nota más alta de mi promoción".

## Style
- Percentages: **no space** before % (41%, 61,49%), Raquel's choice. Decimal comma.
- Units keep a space: 28 s, 50 £.
- Months in lowercase: "Julio – noviembre de 2024", "Enero – mayo de 2025".
- Spanish quotation marks «» for quoted copy.
- Tote UI labels that appear in English screenshots stay in English inside «» (e.g. «Place Bet», «My Account», «Open bets»).
- Roles: Diseñadora UX/UI, Diseñadora UX júnior, Investigadora y diseñadora UX (en solitario).
- Hero meta labels: Proyecto, Rol, Equipo, Herramientas, Fechas.
- Section headings: El reto, La solución, Impacto, Punto de partida, Proceso de diseño, Qué se lanzó, Diseño final, Resultados, Próximos pasos, Qué aprendí, Qué haría diferente.
- Table cells stay on one line where the English does; shorten rather than wrap (e.g. "Comparar fechas", "Precio por persona y total").
- Tone preferences from the audit: avoid calques ("más de ellos", "alrededor del juego", "vivir con él"), opening gerunds, and "presionar"; prefer first person for Raquel's own work ("Me centré en…"). Raquel prefers the simple past ("pasaron") over "han pasado".

## Layer naming (Figma)
- Section layers match the side-menu labels: English on EN pages, Spanish on ES pages. Structural containers (Hero, Case study content, Body, Sidebar navigation, Footer, Contact CTA, Project navigation) stay in English.
- Language switch: component "Language switch" (Components page), option B: codes "EN | ES", current language plain text, other underlined link; each code needs an accessible full name in code. Placed in the top nav, 24px left of LinkedIn/CV, on every page.
