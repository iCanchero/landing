---
title: Torneos
seoTitle: Cómo organizar un torneo de fútbol en tu cancha
description: Guía para clubes que usan iCanchero. Organiza una liga, un relámpago o una eliminación directa: aparta canchas, registra equipos, cobra inscripciones, publica el rol de juegos y captura resultados.
audience: clubes
order: 1
updated: 2026-12-30
---

Con iCanchero organizas torneos de fútbol desde la consola de tu club. Las canchas quedan apartadas en tu calendario, el rol de juegos se arma solo, y la tabla y las llaves se calculan con cada resultado. Los jugadores ven todo en la app y cualquiera puede seguir el torneo en su página pública.

Esta guía sigue el orden en que se organiza un torneo. Al final hay [preguntas frecuentes](#preguntas-frecuentes) sobre desempates, pagos y casos especiales.

## Antes de empezar {#antes-de-empezar}

- **Quién puede organizar.** Los usuarios con rol de **Propietario** o **Administrador** crean y manejan los torneos. El resto del **Personal** del club puede verlos, pero no cambiarlos.
- **Canchas.** Necesitas al menos una cancha activa con fútbol. Por ahora los torneos son solo de fútbol.
- **Dónde.** En la consola, entra a **Torneos** en el menú.

### Paso a paso

1. [Crea el torneo](#crear-el-torneo) y elige el tipo: liga, relámpago o eliminación directa.
2. [Aparta los horarios](#horarios) de cancha donde se van a jugar los partidos.
3. [Registra los equipos](#equipos) y [arma sus plantillas](#plantillas-y-enlaces) con enlaces.
4. Si cobras por iCanchero, [configura la inscripción](#cobros).
5. [Genera y publica el rol de juegos](#rol-de-juegos).
6. [Captura los resultados](#resultados) después de cada partido. La [tabla](#tabla) se actualiza sola.
7. Juega la [liguilla](#liguilla), la [eliminatoria del relámpago](#relampago) o las [llaves](#eliminacion-directa).
8. [Termina el torneo](#terminar) o deja que termine solo con la final.

### Estados del torneo

| Estado            | Qué significa                                                                                                                 |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Inscripciones** | Estás preparando el torneo: agregas equipos, apartas horarios y armas el rol de juegos. Los enlaces para unirse ya funcionan. |
| **En juego**      | Ya publicaste el rol de juegos. Los jugadores y el público lo ven. Ya no se agregan equipos.                                  |
| **Terminado**     | Ya hay campeón.                                                                                                               |
| **Cancelado**     | El torneo no sigue. Los horarios que no habían empezado quedan libres.                                                        |

## Elige el tipo de torneo {#tipos-de-torneo}

|                                 | Liga                                              | Relámpago                                           | Eliminación directa                       |
| ------------------------------- | ------------------------------------------------- | --------------------------------------------------- | ----------------------------------------- |
| **Cómo se juega**               | Todos contra todos en una sola tabla              | Grupos de todos contra todos y después eliminatoria | Llaves desde el primer partido, sin tabla |
| **Vueltas**                     | Una vuelta o ida y vuelta                         | Una vuelta en cada grupo                            | Por ronda: partido único o ida y vuelta   |
| **Al final**                    | Liguilla, si la activas                           | Eliminatoria a partido único                        | La final                                  |
| **Si una llave queda empatada** | Avanza el mejor de la tabla o penales (tú eliges) | Penales                                             | Penales                                   |
| **Equipos**                     | Los que quieras                                   | De 1 a 8 grupos                                     | De 2 a 32                                 |
| **Normalmente dura**            | Semanas o meses                                   | Un día o un fin de semana                           | Lo que tú decidas                         |

Las victorias valen 3 puntos y los empates 1.

## Crea el torneo {#crear-el-torneo}

En **Torneos**, haz clic en **Nuevo torneo** y llena:

- **Nombre** y **Tipo de torneo**: Liga, Relámpago o Eliminación directa.
- **Primer día** y **Último día.**
- **Equipos planeados.** Con este número la consola calcula cuántos partidos (y horarios) necesitas. Si todavía no sabes, elige **Sin definir**.
- **Formato** (liga): **Una vuelta** o **Ida y vuelta**.
- **Jornadas**: cómo se reparten en los horarios.
  - **Una jornada por semana**: cada jornada se juega en su propia semana, de lunes a domingo.
  - **Jornadas seguidas**: cada jornada empieza en el siguiente horario libre, aunque sea la misma semana o el mismo día.
  - En eliminación directa se llaman **Una ronda por semana** y **Rondas seguidas**.
- **Marcador por default**: el resultado cuando un equipo no se presenta. Normalmente 3-0.
- **Desempate en la tabla**: **Partidos entre ellos** o **Tarjetas**. Lo explicamos en [La tabla](#tabla).
- **Mínimo de jugadores por equipo** y **Máximo de jugadores por equipo**. Por default son 8 y 20. El mínimo también sirve para dividir la inscripción entre los jugadores.
- **Cierre de inscripciones** (opcional): el último día en que los jugadores pueden unirse por su cuenta. Sin fecha, pueden unirse hasta el último día del torneo.
- **Precio por equipo (MXN)** y **Forma de pago**, si vas a cobrar por iCanchero. Déjalo vacío si cobras por tu cuenta. Ver [Cobra la inscripción](#cobros).
- **Descripción** (opcional).

Según el tipo, también configuras la **Liguilla** (liga), los **Grupos y eliminatoria** (relámpago) o la **Eliminatoria** (eliminación directa). Lo vemos en su sección.

Puedes cambiar casi todo después con **Editar torneo**, con algunas excepciones:

- Al publicar el rol de juegos se fijan el tipo de torneo, las vueltas y los grupos.
- Cuando empieza la liguilla o la eliminatoria, ya no cambia su formato.
- En cuanto hay un pago registrado, ya no cambian el precio ni el mínimo de jugadores.

## Aparta los horarios {#horarios}

Los partidos se juegan en horarios que el torneo aparta con anticipación. Cada uno queda como una reserva de **Torneo** en el calendario del club, así que nadie más puede reservar esa cancha a esa hora.

1. En la pestaña **Horarios**, haz clic en **Agregar horarios**.
2. Elige los **Días**, la hora (**Desde** y **Hasta**), los **Minutos por partido**, las **Canchas**, y la **Primera fecha** y la **Última fecha**. El patrón se repite cada semana entre esas fechas.
3. En **Disponibilidad** ves qué horarios están libres y por qué los demás no: _Ya hay una reserva_, _Un cliente está reservando_, _Fuera del horario del club_, _Ya pasó_ o _Cancha no disponible_. Las reservas que ya existen no se tocan.
4. Elige los que quieras y haz clic en **Reservar**.

Algunos detalles:

- La consola te dice cuántos horarios necesitas: _Horarios para 12 de 15 partidos_. En una liga cuenta la fase regular (la liguilla se aparta después). En un relámpago cuenta los grupos y la eliminatoria. En eliminación directa, un horario por partido.
- Si en el rango sobra un pedazo más corto que un partido, no se usa.
- Un día de juego puede pasar de medianoche y terminar a más tardar a las 06:00.
- Si apartas horarios después del último día, el torneo se alarga hasta el último horario. Sirve para reponer partidos por lluvia o retrasos.
- Se reserva todo o nada. Si alguien tomó una cancha mientras elegías, no se aparta ninguno y te mostramos la disponibilidad nueva.
- Los horarios del torneo no se cambian desde **Reservas**. Se manejan desde el torneo.

**Para liberar horarios** que ya no necesitas, haz clic en ellos en la pestaña **Horarios** y luego en **Liberar**. La cancha vuelve a quedar disponible. Un horario que ya tiene partido se libera después de moverlo, y uno que ya empezó no se puede liberar.

> **Consejo:** aparta unos horarios de sobra. Te sirven para reprogramar partidos pospuestos sin buscar cancha a última hora.

## Registra los equipos {#equipos}

En la pestaña **Equipos**, haz clic en **Agregar equipo**:

- **Nombre del equipo** (no se puede repetir en el torneo) y **Color del uniforme.**
- **Nombre del capitán** y **Teléfono del capitán.** El capitán es el contacto del equipo; marca **El capitán también juega** si es jugador. Si eliges a alguien de iCanchero, queda como capitán de inmediato y le avisamos. Si el número no tiene +52, se asume que es de México.

Puedes agregar equipos mientras el torneo está en **Inscripciones**. Al publicar el rol de juegos, la lista de equipos queda cerrada.

Un equipo aparece como **Confirmado** cuando llega al mínimo de jugadores y, si cobras por iCanchero, ya pagó (o pagó el anticipo).

### Dar de baja un equipo {#dar-de-baja}

Abre el equipo y elige **Dar de baja**. Sus jugadores quedan libres para unirse a otro equipo.

- **Antes de publicar**, el equipo pasa a **Dados de baja** con su plantilla, y puedes **Restaurar** todo. No se puede restaurar si alguno de sus jugadores ya está en otro equipo o si la plantilla pasa del máximo.
- **Después de publicar**, sus partidos pendientes se cancelan y sus horarios quedan libres. Los partidos que ya jugó dejan de contar en la tabla. En una eliminatoria, pierde su llave. Ya no se puede restaurar.
- Si el equipo pagó, el mismo aviso te deja **reembolsar sus pagos** de una vez. También puedes hacerlo después: el equipo sigue en **Dados de baja** con sus pagos.

## Arma las plantillas con enlaces {#plantillas-y-enlaces}

Cada equipo tiene su plantilla. Hay varias formas de llenarla:

- **Agregar jugador y elegir a alguien de iCanchero.** Se une de inmediato y le llega un aviso y un correo.
- **Agregar jugador con nombre y teléfono.** Solo el nombre es obligatorio. Si alguien tiene ese teléfono verificado en la app, le ofrecemos el lugar y puede aceptarlo (o decir que no es él).
- **Enlace del equipo.** Usa **Copiar enlace** y mándalo al capitán o al grupo de WhatsApp del equipo. Quien lo abra se une desde la app.
  - Activa **Aprobar a cada jugador antes de que se una** si quieres que el capitán acepte a cada uno. Al capitán le llega un aviso con cada solicitud, y tú también puedes **Aceptar** desde la consola.
  - Si el enlace llegó a quien no debía, usa **Cambiar**: el anterior deja de funcionar al instante y los que ya se unieron se quedan.
- **Enlace de un jugador.** Cada lugar de la plantilla tiene su propio enlace. Si el lugar tiene teléfono, solo funciona para quien tenga ese teléfono verificado. Si no, el primero en aceptar se queda con el lugar.

Reglas que conviene saber:

- **Un jugador solo puede estar en un equipo por torneo.**
- Para unirse por su cuenta, el jugador necesita la app y su teléfono verificado.
- Los enlaces siguen funcionando después de publicar, hasta el **Cierre de inscripciones** (o el último día del torneo). Después del cierre, los jugadores ya no pueden unirse y el capitán ya no puede agregar ni quitar jugadores. Tú sí puedes cambiar las plantillas en cualquier momento, y un jugador siempre puede salirse.
- Cuando el capitán tiene su cuenta de iCanchero ligada al equipo, maneja la plantilla desde la app.
- Por privacidad, ni tú ni el capitán ven si un teléfono tiene cuenta de iCanchero. Las plantillas de un equipo no las ven los demás equipos ni la página pública.

## Cobra la inscripción {#cobros}

Cobrar por iCanchero es opcional. Si pones un **Precio por equipo (MXN)**, cada jugador paga **su lugar** desde la app con tarjeta, y tú registras lo que te paguen en efectivo o por transferencia.

**Precio por lugar.** Es el precio del equipo entre el mínimo de jugadores. Por ejemplo, $2,400 con un mínimo de 8 son $300 por lugar. Si la división no es exacta, los centavos se reparten para que el equipo completo pague exactamente el precio.

**Forma de pago:**

- **Un solo pago**, con **Fecha límite de pago** opcional.
- **Anticipo y resto**: un porcentaje de **Anticipo** con su fecha (**El anticipo vence**) y el resto antes de **El pago completo vence**.

Las fechas tienen que ser antes de que termine el torneo.

**Cómo va cada equipo.** En la lista de equipos ves si está **Pagado**, cuánto lleva (por ejemplo, **3/8 pagados**) o si tiene **Pago atrasado** porque venció una fecha sin los lugares que tocaban. Un equipo atrasado no se bloquea: tú decides si juega. Al capitán le llega un recordatorio 3 días y 1 día antes de cada fecha límite.

**Pagos con tarjeta (en la app).** Cualquier jugador del equipo puede pagar uno o varios lugares. Mientras paga, esos lugares se apartan 15 minutos para que dos personas no paguen el mismo. Al capitán le avisamos de cada pago.

**Efectivo o transferencia.** Abre el equipo y, en **Pagos**, haz clic en **Registrar pago**. Elige **¿Quién pagó?**, los **Lugares**, la **Forma de pago** y, si quieres, una **Referencia** (el folio de la transferencia o una nota). Si te equivocaste, usa **Anular pago**: esos lugares vuelven a quedar por pagar. Los pagos con tarjeta no se anulan, se reembolsan.

### Reembolsos {#reembolsos}

Los reembolsos los decide el club, caso por caso. En el pago, elige **Reembolsar** y luego:

- **Todo**: los lugares vuelven a quedar sin pagar.
- **Una parte**: funciona como un descuento y los lugares siguen pagados.

Cada pago se reembolsa una sola vez. Los pagos con tarjeta regresan a la tarjeta por Stripe; la comisión no se recupera y al jugador le llega un correo. En efectivo o transferencia, el reembolso solo queda registrado: el dinero se lo entregas tú.

El único reembolso automático es cuando un pago con tarjeta se completa después de que se venció su apartado de 15 minutos y alguien más ya pagó esos lugares.

## Genera y publica el rol de juegos {#rol-de-juegos}

Cuando tengas los equipos y los horarios, ve a la pestaña **Partidos** y haz clic en **Generar partidos**. La consola arma el todos contra todos y lo acomoda en tus horarios:

- Nunca pone a un equipo en dos partidos a la vez. Si no hay forma de evitarlo, te pide agregar horarios en otra hora o cancha.
- Procura que un equipo no juegue un partido justo después de otro, ni dos veces el mismo día, ni en días seguidos.
- Reparte los horarios tempraneros y los nocturnos entre todos los equipos.
- Con un número impar de equipos, en cada jornada uno **Descansa**.
- En ida y vuelta, la vuelta cambia de local.

El reparto tiene algo de azar: si haces clic en **Generar de nuevo**, sale un rol distinto (y se pierden los cambios que hiciste a mano).

**Ajusta los partidos** con **Cambiar horario**: elige un horario libre para **Mover** el partido, o uno que ya tiene partido para **Intercambiar** los dos. Si después agregas o quitas equipos o cambias las vueltas, la consola te avisa que hay que generar los partidos de nuevo.

**Publica** con **Publicar rol de juegos**. Para hacerlo, cada partido necesita horario (y en un relámpago, cada equipo necesita grupo). Si algún equipo no llega al mínimo de jugadores o no ha pagado, te avisamos, pero puedes publicar igual.

Al publicar:

- Los jugadores ven el calendario en la app y reciben un aviso.
- Se abre la [página pública del torneo](#lo-que-ven-los-jugadores).
- Ya no se pueden agregar equipos ni cambiar el tipo, las vueltas o los grupos.
- Puedes seguir moviendo e intercambiando partidos. Los equipos afectados reciben aviso.

En eliminación directa no hay botón de publicar: el torneo se publica al [sortear las llaves](#eliminacion-directa).

## Captura los resultados {#resultados}

Los resultados los captura solo el club, desde la consola. En la pestaña **Partidos**, cuando el partido ya empezó, haz clic en **Capturar resultado** y escribe el **Marcador**.

En el menú de cada partido también tienes:

- **Equipo no se presentó**: el otro equipo gana con el marcador por default (por ejemplo, 3-0).
- **Posponer**: el horario queda libre y el partido espera uno nuevo. Dáselo después con **Reprogramar**.
- **Cancelar partido**: no se jugará ni cuenta para la tabla, y su horario queda libre. Solo en la fase regular y en los grupos. Si te arrepientes, **Reprogramar** lo regresa al rol.
- **Corregir resultado** y **Borrar resultado**, para cuando te equivocaste de marcador o de partido.
- **Ver historial**: cada cambio queda registrado con quién lo hizo. Los jugadores solo ven que lo cambió el club.

Si el torneo desempata con tarjetas, al capturar el resultado de la fase regular o de grupos también escribes las **Amarillas** y **Rojas** de cada equipo.

Si una llave de eliminatoria termina empatada y se define en penales, al capturar el último partido te pedimos el marcador de los penales. Los penales no pueden quedar empatados.

> Los avisos de resultados y cambios salen a los 2 minutos. Si corriges un error antes, los jugadores no reciben el equivocado.

## La tabla y los desempates {#tabla}

La tabla se calcula con los resultados, así que cualquier corrección la actualiza al momento.

- 3 puntos por victoria, 1 por empate. Los partidos ganados por default cuentan con su marcador.
- Se ordena por **puntos**, luego **diferencia de goles** y luego **goles a favor**.
- Si siguen empatados, decide el desempate que elegiste:
  - **Partidos entre ellos**: una mini tabla solo con los partidos entre los equipos empatados (puntos, diferencia y goles).
  - **Tarjetas**: menos amarillas y luego menos rojas.
- Si quedan iguales en todo, la tabla los ordena por nombre. Cuando inicies la liguilla o la eliminatoria, podrás ponerlos en el orden de un sorteo. Ver [empates en todo](#empates-en-todo).
- Los partidos de un equipo dado de baja dejan de contar para todos, también los que ya se jugaron.

En un relámpago hay una tabla por grupo. En eliminación directa no hay tabla.

## Liguilla {#liguilla}

La liguilla es opcional y se juega al terminar la fase regular de una liga. Se configura al crear o editar el torneo:

- **Clasifican**: cuántos equipos de arriba de la tabla pasan (por default, 8).
- **Rondas**: ida y vuelta o partido único. La **Final** se configura aparte.
- **Si el global queda empatado** y **Si la final queda empatada**: **Avanza el mejor de la tabla** o **Penales**.
- **Llaves de la eliminatoria**:
  - **Se arman en cada ronda**: en cada ronda, el mejor que siga vivo juega contra el peor.
  - **Fijas desde el inicio**: cada equipo conoce su camino a la final desde el principio.

Si los clasificados no completan una llave (por ejemplo, 6 equipos), los mejores de la tabla **descansan la primera ronda** y pasan directo. En cada llave, el mejor de la tabla juega el último partido de local.

**Para iniciarla**, todos los partidos de la fase regular tienen que tener resultado o estar cancelados. Entonces aparece **Iniciar liguilla**. En el aviso ves quién clasifica y, si hay equipos iguales en todo, los ordenas según su sorteo. Al iniciar, la fase regular se cierra y sus resultados ya no cambian.

**Cómo se decide una llave:**

1. Si un equipo se dio de baja o no se presentó, pierde la llave.
2. Si no, gana quien meta más goles en el global.
3. Si el global queda empatado, avanza el mejor de la tabla o se tiran penales, según lo que elegiste.

No hay gol de visitante ni tiempo extra.

**Horarios.** Cada ronda se crea en cuanto termina la anterior y se acomoda en los primeros horarios libres. Con una jornada por semana, la ida va en una semana y la vuelta en la siguiente. Si no hay horarios suficientes, los partidos esperan y se acomodan solos en cuanto apartes más. Puedes iniciar la liguilla aunque falten horarios.

**Correcciones.** Si corriges un resultado que cambia quién avanzó, se deshacen las rondas siguientes, siempre que todavía no tengan resultados.

**Deshacer liguilla** borra sus partidos y vuelve a abrir la fase regular. Solo se puede mientras la liguilla no tenga ningún resultado.

## Relámpago: grupos y eliminatoria {#relampago}

En la configuración del torneo eliges:

- **Grupos**: de 1 a 8 (A a H).
- **Pasan por grupo**: de 1 a 4. Con un solo grupo tienen que pasar al menos 2.
- **Mejores terceros** (o segundos, o cuartos), cuando hacen falta para completar la llave. Ver abajo.
- **Llaves de la eliminatoria**: fijas desde el inicio o armadas en cada ronda.
- **Desempate en la tabla.**

La eliminatoria del relámpago siempre es a partido único y, si queda empatado, se define en penales.

**Arma los grupos** en la pestaña **Equipos**: acomoda cada equipo en su grupo o usa **Sortear grupos** para repartirlos al azar, lo más parejo posible. Los equipos nuevos entran al grupo con menos equipos. Cada grupo necesita al menos 2 equipos para publicar, y los grupos se fijan al publicar el rol de juegos.

**Mejores terceros.** Si los que pasan por grupo no completan una llave de 2, 4, 8, 16 o 32, se completa con los mejores del siguiente lugar de todos los grupos. Por ejemplo, con 3 grupos y 2 por grupo pasan 6 equipos; los 2 mejores terceros completan los 8. Se comparan por puntos, diferencia de goles, goles a favor y, si el torneo usa tarjetas, tarjetas. Solo se ofrecen cuando faltan menos equipos que el número de grupos.

**Inicia la eliminatoria** cuando todos los partidos de grupos tengan resultado o estén cancelados: haz clic en **Iniciar eliminatoria**. Si hay equipos iguales en todo, los ordenas según su sorteo, aunque eso cambie quién pasa.

**Cómo se cruzan:**

- Con **llaves fijas** y los 2 primeros de 2, 4 u 8 grupos, los cruces se conocen desde antes: de un lado 1A–2B, 1C–2D, 1E–2F y 1G–2H; del otro, 1B–2A, 1D–2C, 1F–2E y 1H–2G. Dos equipos del mismo grupo solo se pueden volver a ver en la final.
- En cualquier otro caso, van primero los ganadores de grupo, luego los segundos y así, y la primera ronda se cruza para que no se enfrenten equipos del mismo grupo cuando se pueda.

Los partidos de la eliminatoria se acomodan en los primeros horarios libres, procurando que ningún equipo juegue dos horarios seguidos para que descanse. El relámpago termina solo con la final.

## Eliminación directa {#eliminacion-directa}

1. Agrega los equipos y aparta horarios. Para empezar necesitas al menos los horarios de toda la primera ronda.
2. Haz clic en **Sortear llaves**. Se sortean al azar; si ya hicieron el sorteo en persona, cambia los equipos de lugar para que quede igual. **Sortear de nuevo** hace otro sorteo.
3. Haz clic en **Guardar llaves**. Con eso **se publica el torneo**: los jugadores ven las llaves y reciben avisos, y ya no se pueden agregar equipos.

Si los equipos no completan una llave, los primeros del sorteo pasan directo a la siguiente ronda. Cada ronda (y la final) se juega a partido único o ida y vuelta, según lo configuraste, y si queda empatada se define en penales. Mientras no haya resultados, **Deshacer eliminatoria** borra los partidos y te deja sortear las llaves otra vez. El torneo termina solo con la final.

## Termina o cancela el torneo {#terminar}

- **Con liguilla, relámpago o eliminación directa**, el torneo pasa a **Terminado** solo, cuando se define la final.
- **Una liga sin liguilla** se termina a mano: cuando la fase regular acaba, haz clic en **Terminar torneo**. El primero de la tabla queda como campeón. Si te equivocaste, usa **Reabrir torneo**. También tienes que reabrirla si después quieres jugar una liguilla.
- **Cancelar torneo** (en **Más opciones**) libera los horarios que no han empezado. Los partidos jugados quedan en el historial y la página pública sigue funcionando para no romper los enlaces compartidos. No se puede deshacer.

## Lo que ven los jugadores {#lo-que-ven-los-jugadores}

**En la app**, cada jugador ve su equipo, el rol de juegos, la tabla y las llaves, y paga su lugar si cobras por iCanchero. Les avisamos cuando:

- se publica el rol de juegos;
- se mueve, pospone o cancela un partido de su equipo;
- se captura o corrige un resultado de su equipo;
- un partido de liguilla o eliminatoria ya tiene horario;
- falta un día y faltan unas horas para su partido.

Al capitán también le avisamos de las solicitudes para unirse, de cada pago y de las fechas límite de pago.

**La página pública** muestra las llaves, la tabla, los partidos y la lista de equipos (sin plantillas). Se abre al publicar el rol de juegos y sigue disponible cuando el torneo termina o se cancela. Desde el torneo en la consola, el menú **Compartir** te deja copiar el enlace, **Enviar por WhatsApp** o **Ver página pública**. Si el jugador tiene la app instalada, el enlace la abre.

## Preguntas frecuentes {#preguntas-frecuentes}

### ¿Por qué no puedo cancelar un partido de la liguilla o la eliminatoria?

Porque una llave necesita todos sus partidos para tener ganador. Si el partido no se puede jugar en su horario, usa **Posponer** y dale otro con **Reprogramar**. Si un equipo no va a jugar, marca **Equipo no se presentó**: pierde la llave.

### Un equipo no llegó a un partido de ida, ¿queda fuera de la liguilla?

Si marcas **Equipo no se presentó**, sí: un equipo que no se presenta pierde la llave completa. Si prefieres que la llave siga, captura el partido como un resultado normal (por ejemplo, 0-3) y el global se decide con la vuelta.

### ¿Cómo se desempata la tabla?

Por puntos, diferencia de goles y goles a favor. Si siguen iguales, por **Partidos entre ellos** o por **Tarjetas**, según lo que elegiste. Ver [La tabla](#tabla).

### ¿Por qué no cuentan los goles en contra?

Porque nunca deciden nada: si dos equipos tienen la misma diferencia de goles y los mismos goles a favor, también tienen los mismos goles en contra.

### Dos equipos quedaron iguales en todo, ¿quién pasa? {#empates-en-todo}

Lo decide un sorteo, como en cualquier torneo. Hasta que inicies la liguilla o la eliminatoria, la tabla los ordena por nombre. En el aviso de **Iniciar liguilla** (o **Iniciar eliminatoria**), en **Empates en todo**, súbelos o bájalos para que queden como salió el sorteo. Ese orden ya no cambia.

### ¿Qué son los mejores terceros?

En un relámpago, los equipos que completan la eliminatoria cuando los primeros de cada grupo no alcanzan para una llave completa. Ver [Relámpago](#relampago).

### ¿Por qué un equipo pasó directo a la siguiente ronda?

Porque los clasificados no completaban una llave de 2, 4, 8, 16 o 32. Los mejores de la tabla (o los primeros del sorteo, en eliminación directa) descansan la primera ronda.

### ¿Se puede jugar partido por el tercer lugar, tiempo extra o gol de visitante?

Por ahora no. Las llaves empatadas se deciden por la posición en la tabla o por penales.

### Un jugador pagó con tarjeta y se salió del equipo, ¿se le devuelve solo?

No. Los reembolsos los decide el club. Si quieres devolverle, abre el pago y elige **Reembolsar**: le regresa a su tarjeta por Stripe y le llega un correo. La comisión de la tarjeta no se recupera. Ver [Reembolsos](#reembolsos).

### ¿Puedo agregar un equipo después de publicar?

No. Al publicar, la lista de equipos queda cerrada. Antes de publicar puedes agregar equipos, darlos de baja y restaurarlos.

### ¿Por qué no me deja capturar un resultado?

Revisa que el rol de juegos esté publicado, que el partido tenga horario y que ya haya empezado. Si el partido ya tiene resultado, usa **Corregir resultado**.

### ¿Por qué un jugador no puede unirse con el enlace?

Puede ser que no tenga su teléfono verificado en la app, que ya esté en otro equipo del torneo, que la plantilla esté llena, que ya pasó el cierre de inscripciones o que el enlace se cambió. En cualquier caso, tú puedes agregarlo desde la consola.

### ¿El capitán puede capturar resultados?

No. Los resultados solo se capturan desde la consola del club. El capitán maneja la plantilla de su equipo desde la app.

### ¿Por qué cambió el último día del torneo?

Porque apartaste horarios después de esa fecha. El torneo se alarga hasta su último horario.
