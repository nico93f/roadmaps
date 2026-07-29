/* ============================================================
   Spanish layer. Keyed by the English source string so nothing
   can drift out of alignment; missing keys fall back to English.

   Convention: chord symbols stay in cifrado americano (C, Am, G7)
   because that is what every chart in Argentina and Mexico uses,
   even though we say "Do mayor" out loud. Terminology is neutral
   Latin American; tú-imperatives throughout.
   ============================================================ */

const ES = {

ui: {
  "lang-label": "Idioma",
  "eyebrow": "Un mapa de estudio para guitarra y piano",
  "title": 'Acordes y <em>Progresiones</em>',
  "lede": "Cincuenta y nueve cosas que vale la pena entender, ordenadas para que cada una haga más fácil la siguiente. Cada entrada te da el concepto, por qué importa y qué ir a hacer con el instrumento — y después se aparta. La investigación y las horas son tuyas.",
  "meta": '<b>8</b>&nbsp;etapas · <b id="total">59</b>&nbsp;temas · márcalos a medida que los domines · el progreso se guarda en este navegador',
  "legend-h": "Cómo leer los diagramas",
  "legend-1": "<b>Círculo lleno</b> = la fundamental. <b>Contorneado</b> = otra nota del acorde.",
  "legend-2": "Los números son grados de la escala, nunca digitación.",
  "legend-3": "En el mástil: <b>×</b> no la toques · <b>○</b> cuerda al aire.",
  "h-progress": "Progreso",
  "h-view": "Vista",
  "h-stages": "Etapas",
  "reset": "Reiniciar",
  "view-read": "Leer",
  "view-list": "Checklist",
  "filter": "Filtrar temas…",
  "of": "de",
  "blk-c": "Concepto",
  "blk-w": "Por qué",
  "blk-o": "Hazlo tuyo",
  "bench": "La Mesa de Trabajo",
  "bench-lede": "Para consultar, no para leer. Cuatro cosas que vas a querer tener adelante mientras trabajas, para no salir a buscarlas en medio de la práctica.",
  "tool-lab": "Laboratorio de tonalidades — los siete acordes de cualquier tonalidad",
  "tool-circle": "Círculo de quintas",
  "tool-formulas": "Fórmulas de acordes — todo medido contra la escala mayor",
  "tool-intervals": "Intervalos",
  "foot-1": "<b>Cómo usar esto.</b> Baja por la lista. En cada tema lee las tres líneas, después sal a buscar la explicación que te guste — video, libro, quien mejor te lo enseñe — y mete las horas en los dos instrumentos hasta que puedas producirlo sin pensar. Después márcalo y sigue.",
  "foot-2": "Nada de esto está explicado en profundidad, y es a propósito. El mapa es lo que se entrega; el territorio es tuyo.",
  "confirm-reset": "¿Borrar todo el progreso?",
  "raise7": "sube la 7ª →",
  "raise7b": "te da un V7 de verdad"
},

stages: {
"The Raw Material": {
  name: "La Materia Prima",
  sub: "Doce notas, y las distancias entre ellas",
  blurb: "Los acordes no son formas para memorizar: son recetas medidas en semitonos. Si dejas este piso firme, cada fórmula que viene después se construye sola." },

"Building Triads": {
  name: "Construir Tríadas",
  sub: "Tres notas, cuatro sabores, y todas las formas que ya tienes",
  blurb: "El mundo de tres notas es completo y finito. Hay exactamente cuatro maneras de apilar dos terceras, y una vez que puedes construir las cuatro desde una fórmula, nunca más memorizas un diagrama de acorde." },

"Keys and the Seven Chords": {
  name: "Tonalidades y los Siete Acordes",
  sub: "De dónde salen los acordes y por qué se llevan bien",
  blurb: "Una tonalidad son siete notas más una jerarquía. Armoniza esas siete notas y salen siete acordes que son la materia prima de casi todas las canciones que se escribieron: en cualquier tonalidad, en el mismo orden, siempre." },

"How Progressions Move": {
  name: "Cómo se Mueven las Progresiones",
  sub: "La gramática de un acorde yendo al siguiente",
  blurb: "Ya tienes los acordes. Esta etapa es sobre los verbos: qué tipos de movimiento existen entre acordes, cuáles se sienten inevitables, y por qué los mismos cuatro acordes pueden ser cuatro canciones distintas." },

"The Fourth Note": {
  name: "La Cuarta Nota",
  sub: "Séptimas, notas guía, y armonía que se inclina",
  blurb: "Agrega una tercera más arriba de cada tríada y todo el mundo armónico se inclina hacia adelante. El mundo de tres notas se queda quieto; el de cuatro siempre va hacia algún lado." },

"Color and Voicing": {
  name: "Color y Voicings",
  sub: "Tensiones, alteraciones, y qué tocar realmente",
  blurb: "Más allá de la séptima, la armonía deja de tratarse de identidad y pasa a tratarse de color. Esta etapa es tanto sobre qué agregar como sobre qué dejar afuera — y lo segundo es lo difícil." },

"Leaving the Key": {
  name: "Salir de la Tonalidad",
  sub: "Pedir prestado, sustituir, modular",
  blurb: "Todo lo anterior vive dentro de siete notas. Esta etapa es el conjunto de maneras legítimas y bien entendidas de salir de ellas — y es donde pasan la mayoría de los momentos que te gustan de las canciones." },

"Turning It Into Music": {
  name: "Convertirlo en Música",
  sub: "Melodía, oído, análisis, y escribir de verdad",
  blurb: "La armonía no es el objetivo. Esta última etapa es el conjunto de hábitos que convierten todo lo anterior en música que puedes oír, robar, improvisar y escribir." }
},

topics: {

/* ---------- 00 ---------- */
"The twelve notes and the half step": {
  t: "Las doce notas y el semitono",
  f: "1 traste = 1 tecla = 1 semitono",
  c: "La música occidental usa exactamente doce alturas, y después las repite una octava más arriba. El semitono es el movimiento más chico que existe: la tecla que sigue en el piano (blanca o negra), un traste en la guitarra. Todo lo demás es un nombre para una distancia más grande. <b>Nota sobre nombres:</b> al hablar decimos Do Re Mi Fa Sol La Si, pero el cifrado que vas a ver en cualquier chart es el americano — C D E F G A B — y es el que usa este mapa.",
  w: "Cada acorde que vayas a construir en tu vida es una receta escrita en semitonos. Si esta capa queda borrosa, cada fórmula que venga después falla en silencio y terminas memorizando formas.",
  o: "Di la escala cromática subiendo y bajando desde las doce notas — sostenidos al subir, bemoles al bajar — mientras la tocas. En los dos instrumentos. Sin mirar." },

"Intervals — the real unit of music": {
  t: "Intervalos — la unidad real de la música",
  f: "3ªm = 3 semitonos · 3ªM = 4 · 5ªJ = 7",
  c: "Un intervalo es la distancia entre dos notas, con un número (cuántos nombres de nota abarca) más una calidad (mayor, menor, justa, disminuida, aumentada). Dos notas, una etiqueta, un sonido.",
  w: "Los acordes son pilas de intervalos, no formas. Aprende los intervalos una vez y podrás construir cualquier acorde, sobre cualquier fundamental, en cualquier parte de los dos instrumentos, por el resto de tu vida — incluidos acordes que nadie te enseñó.",
  o: "Memoriza cuántos semitonos tiene cada uno de los trece intervalos, del unísono a la octava. Después toca cada uno desde cada fundamental en los dos instrumentos, y cántalo antes de tocarlo." },

"The major scale is your ruler": {
  t: "La escala mayor es tu regla",
  f: "T T S T T T S → 1 2 3 4 5 6 7",
  c: "Numera del 1 al 7 las siete notas de una escala mayor. Esa numeración es la referencia contra la que se mide cada fórmula de acorde que existe — <code>♭3</code> significa el tercer grado de la escala mayor de esa fundamental, bajado un semitono.",
  w: "Los cifrados como m7, sus4, maj7 y 7♯9 son abreviaturas relativas a la escala mayor construida sobre la fundamental del acorde. Sin la regla son ruido; con la regla son instrucciones.",
  o: "Toca la escala mayor en las doce tonalidades, pero entrena más el nombrar que los dedos: alguien dice &ldquo;♭6 de A&rdquo; y respondes F en menos de un segundo. Acá importa más la velocidad para recordar que la de las manos." },

"Find every note on your instrument": {
  t: "Encuentra cada nota en tu instrumento",
  c: "Piano: las teclas negras vienen en grupos de dos y de tres — son tus únicas referencias, y alcanzan. Guitarra: el mástil son seis escalas cromáticas desfasadas entre sí, y las formas de octava (dos cuerdas más arriba, dos trastes más adelante) te dejan saltar rápido a cualquier nota.",
  w: "No puedes hacer un voicing, invertir ni improvisar sobre un acorde que no encuentras físicamente. Este es el cuello de botella real de casi todos los guitarristas, y limita en silencio todo lo demás de este mapa.",
  o: "Ejercicio de nota al azar: elige una nota y encuentra todas sus apariciones en todo el teclado o el diapasón en menos de cinco segundos. Diez minutos por día, hasta que sea aburrido." },

/* ---------- 01 ---------- */
"Stacking thirds — why triads exist at all": {
  t: "Apilar terceras — por qué existen las tríadas",
  c: "Una cuerda vibrando produce una fundamental, después su octava, después una quinta, después otra octava, después una tercera mayor. La tríada mayor es literalmente los primeros armónicos de una sola nota, y por eso apilar terceras no es una convención arbitraria.",
  w: "Explica por qué las tríadas se sienten estables, por qué las quintas solas suenan fuertes pero vacías, y por qué las segundas y las séptimas suenan a tensión. Dejas de memorizar qué acordes suenan bien y empiezas a oír por qué.",
  o: "Toca un E grave en la guitarra y haz armónicos en los trastes 12, 7 y 5. Estás oyendo la octava, la quinta y la segunda octava de la serie de armónicos. Busca la tercera arriba del traste 4." },

"The major triad": {
  t: "La tríada mayor",
  f: "1 – 3 – 5",
  c: "Apila una tercera mayor y después una menor: fundamental, 3ª, 5ª. En C es C&nbsp;E&nbsp;G. Tres notas, uno de los objetos más estables de la música.",
  w: "Es el centro de gravedad de todo lo demás en este mapa. Cualquier acorde más complicado es una tríada mayor con una nota agregada, alterada o sacada.",
  o: "Construye las doce tríadas mayores desde la fórmula, no desde la memoria, en los dos instrumentos. Después encuentra la misma tríada en tres lugares físicamente distintos del mástil y del teclado." },

"The minor triad — flatten the 3rd": {
  t: "La tríada menor — baja la 3ª",
  f: "1 – ♭3 – 5",
  c: "Toma la tríada mayor y baja la 3ª exactamente un semitono. C&nbsp;E&nbsp;G se vuelve C&nbsp;E♭&nbsp;G. Una nota, un traste, una tecla a la izquierda — esa es toda la diferencia entre los dos polos emocionales de la música occidental.",
  w: "Este es el molde de cada alteración que viene después. Cuando internalizas &ldquo;encuentra la 3ª y muévela&rdquo;, nunca más memorizas un acorde menor: lo fabricas en el momento, en cualquier voicing, en cualquier posición.",
  o: "Piano: toca las doce tríadas mayores y baja la nota del medio una tecla. Doce veces. Guitarra: toma las formas de C, A, G, E y D, averigua qué dedo tiene la 3ª y muévelo un traste atrás. Sigue hasta que detectar la 3ª en cualquier forma sea instantáneo." },

"Diminished and augmented": {
  t: "Disminuida y aumentada",
  f: "dism = 1 ♭3 ♭5   ·   aum = 1 3 ♯5",
  c: "Solo hay cuatro maneras de apilar dos terceras. Mayor+menor da mayor, menor+mayor da menor, menor+menor da disminuida, mayor+mayor da aumentada. La disminuida y la aumentada son simétricas, inestables, y quieren moverse.",
  w: "Estos son tus acordes de tensión. La disminuida es la semilla de la función dominante; la aumentada es un conector cromático. Y con estas ya conoces el conjunto completo de tríadas: no hay una quinta clase.",
  o: "Construye las doce de cada una. Después fíjate que las tríadas aumentadas dividen la octava en tres partes iguales: averigua cuántas aumentadas genuinamente distintas existen (la respuesta es cuatro, y ese dato sirve más adelante)." },

"sus2 and sus4 — take the 3rd out": {
  t: "sus2 y sus4 — saca la 3ª",
  f: "sus4 = 1 4 5   ·   sus2 = 1 2 5",
  c: "Suspender significa reemplazar la 3ª, no agregarle algo. Sacas la nota que decide mayor o menor y el acorde pierde el género: no es alegre ni triste, solo abierto.",
  w: "La ambigüedad es un color que se usa. Los acordes sus retrasan la resolución, entran cómodos debajo de casi cualquier nota de melodía de la tonalidad, y son la base de ese sonido de guitarra con cuerdas al aire.",
  o: "Toca Dsus4→D y Asus2→A y siente cómo la nota suspendida quiere caer. Después descubre que Csus2 y Gsus4 tienen exactamente las mismas tres notas: mismo acorde, distinto centro." },

"Inversions and the bass note": {
  t: "Inversiones y la nota del bajo",
  f: "C/E · C/G",
  c: "Las mismas tres notas con una nota distinta abajo. Estado fundamental (la fundamental abajo), primera inversión (la 3ª abajo), segunda inversión (la 5ª abajo). Se escriben con barra: C/E, C/G.",
  w: "La nota del bajo decide cómo funciona un acorde y qué tan suave se conecta con el siguiente. Es la diferencia entre una progresión que da tumbos y una que camina.",
  o: "Toca I–IV–V–I en una tonalidad usando solo inversiones que mantengan tu mano dentro de un rango de cinco notas. En guitarra, encuentra C, C/E y C/G y escucha cómo cambia el peso del mismo acorde." },

"Voice leading — move the least": {
  t: "Conducción de voces — muévete lo mínimo",
  c: "Trata cada nota de un acorde como un cantante con su propia línea. Cuando cambia el acorde, cada voz se mueve a la nota más cercana disponible — idealmente un semitono o un tono — y cualquier nota compartida entre los dos acordes simplemente se queda quieta.",
  w: "Es la mejora de sonido más grande que tienes disponible, y no cuesta acordes nuevos. Misma progresión, mejor conducción de voces, y pasa de estudiante a profesional. Además te regala melodías internas.",
  o: "Toca una progresión entera con una sola regla: ninguna voz puede moverse más de dos semitonos. Después tócala mal a propósito, todo en estado fundamental y con saltos grandes, y escucha exactamente qué te venías perdiendo." },

"A chord is not a voicing": {
  t: "Un acorde no es un voicing",
  c: "Un acorde es un conjunto de notas. Un voicing es una disposición física concreta de esas notas: cuáles, en qué octavas, en qué orden, cuáles duplicadas, cuáles afuera. Voicing cerrado = todo dentro de una octava; abierto = repartido.",
  w: "&ldquo;El acorde&rdquo; es una abstracción — lo que el oyente escucha es el voicing. Componer es un poco elegir acordes y muchísimo elegir voicings.",
  o: "Toca un mismo acorde de C mayor en diez voicings genuinamente distintos en cada instrumento. Grábalos y escúchalos. Todos son C mayor y ninguno suena igual." },

"Triads all over the neck, all over the keyboard": {
  t: "Tríadas por todo el mástil, por todo el teclado",
  c: "Guitarra: cualquier tríada tiene tres inversiones en cada uno de los cuatro grupos de cuerdas contiguas — doce formas chicas por tipo de tríada, que cubren todo el mástil. Piano: tres inversiones en cada octava, con cualquier mano, en cualquier registro.",
  w: "Los acordes con cejilla son una muleta de principiante que se come las seis cuerdas. Las tríadas chicas te dejan poner la armonía en un registro específico, no pisarle el lugar al bajo ni al cantante, y acompañar de verdad en vez de rasguear.",
  o: "Toma C mayor. Toca sus tres inversiones en las tres cuerdas agudas, subiendo por el mástil. Después el grupo 2-3-4, después 3-4-5. Después todo en menor. Es un mes de trabajo y te cambia cómo se ve el mástil." },

"CAGED — the guitar's five windows": {
  t: "CAGED — las cinco ventanas de la guitarra",
  c: "Las cinco formas abiertas C, A, G, E y D son las únicas cinco maneras en que una tríada mayor se acomoda sobre seis cuerdas. Súbelas por el mástil y generan todos los acordes mayores, y se encastran en un mapa que cubre el diapasón entero.",
  w: "Convierte seis cuerdas confusas en cinco zonas conectadas que se repiten. Todo guitarrista termina armando este mapa por accidente: ármalo a propósito, y años antes.",
  o: "Toca C mayor en las cinco posiciones CAGED, de la cejuela al traste 12. Después, en cada posición, deriva Cm, C7, Cmaj7 y Cm7 moviendo la 3ª y agregando la 7ª. Pianistas: el ejercicio equivalente son las tres inversiones de las doce tríadas, manos separadas, con los ojos cerrados." },

/* ---------- 02 ---------- */
"Key and tonic — the feeling of home": {
  t: "Tonalidad y tónica — la sensación de casa",
  c: "Una tonalidad es un conjunto de siete notas más una jerarquía: una nota, la tónica, se siente como casa, y todas las demás se escuchan como una distancia respecto de ella. Tónica es un trabajo, no una altura: cualquiera de las doce puede ocuparlo.",
  w: "La tensión y la relajación solo existen respecto de una casa. Sin tónica, los acordes son sonidos en fila. Cada progresión que escribas es una historia sobre irse de casa y volver, o sobre negarse a volver.",
  o: "Toca cualquier loop de acordes, frena en seco y canta la nota que se siente como el final. Esa es la tónica. Hazlo con diez canciones que te gusten, incluida una donde la respuesta te sorprenda." },

"Harmonising the major scale": {
  t: "Armonizar la escala mayor",
  f: "I  ii  iii  IV  V  vi  vii°",
  c: "Construye una tríada sobre cada grado de la escala mayor usando solo notas de esa escala. Siempre sale la misma secuencia de calidades: mayor, menor, menor, mayor, mayor, menor, disminuida. Siempre. En todas las tonalidades. Sin excepciones.",
  w: "Es el dato más valioso de toda la armonía popular. La abrumadora mayoría de las canciones son estos siete acordes reordenados. Aprende el patrón una vez y sabes los acordes de las doce tonalidades.",
  o: "Di y toca los siete acordes diatónicos de las doce tonalidades mayores hasta que sea reflejo y no cuenta. Después toma cinco canciones que te sepas y verifica cuáles de los siete están usando." },

"Roman numerals": {
  t: "Cifrado con números romanos",
  c: "Mayúscula es mayor, minúscula es menor, ° es disminuido, y el número es el grado de la escala donde está la fundamental. <code>I–V–vi–IV</code> describe una relación, no un conjunto de letras.",
  w: "Es el idioma del análisis y el mecanismo de la transposición. Te deja tomar una progresión de cualquier canción, en cualquier tonalidad, y usarla en la tuya — y es como vas a guardar todo lo que aprendas de acá en adelante.",
  o: "Pasa a números romanos, a mano, los acordes de diez canciones. Después tócalas en tres tonalidades distintas leyendo solamente los números. Si tienes que frenar a calcular, repítelo mañana." },

"Function — tonic, subdominant, dominant": {
  t: "Función — tónica, subdominante, dominante",
  c: "Los siete acordes hacen tres trabajos. <b>Tónica</b> (I, vi, iii) es reposo. <b>Subdominante</b> (IV, ii) es salida. <b>Dominante</b> (V, vii°) es tensión que exige resolución. La música suele fluir T → S → D → T.",
  w: "La función es <em>por qué</em> se mueven los acordes. Cuando la escuchas, dejas de memorizar progresiones y empiezas a generarlas — y puedes cambiar cualquier acorde por otro que haga el mismo trabajo sin romper la frase.",
  o: "Etiqueta la función de cada acorde en cinco canciones. Después escribe una progresión al revés: elige primero la secuencia de funciones y después los acordes." },

"The leading tone and V → I": {
  t: "La sensible y V → I",
  f: "V7 → I",
  c: "El séptimo grado está un semitono debajo de la tónica y tira fuerte hacia ella — por eso se llama sensible. El acorde de V la contiene. Agrega la ♭7 para armar V7 y consigues una segunda voz tirando en la dirección contraria.",
  w: "Este es el motor de la música tonal. Casi toda la armonía funcional es preparar esta resolución, entregarla, o esquivarla a propósito. Todo lo de la Etapa&nbsp;06 es una variación de este único evento.",
  o: "En tres tonalidades, toca V7 → I e identifica las dos voces que se mueven por semitono en direcciones opuestas. Después estíralo: quédate cuatro compases en V7 antes de dejarlo aterrizar, y nota cuánta presión se acumula." },

"Cadences — musical punctuation": {
  t: "Cadencias — la puntuación de la música",
  c: "<b>Auténtica</b> V–I es un punto final. <b>Plagal</b> IV–I es un aterrizaje más suave, el &ldquo;amén&rdquo;. La <b>semicadencia</b> termina en V, una coma que te deja colgado. La <b>rota</b> V–vi es el chiste: la resolución llega a la dirección equivocada.",
  w: "Las cadencias definen dónde empiezan y terminan las frases, y con qué firmeza cierran. Son lo que hace que una pieza se sienta estructurada en vez de simplemente seguir hasta que para.",
  o: "Encuentra un ejemplo real de cada una en canciones que ya conoces. Después escribe una frase de ocho compases con una semicadencia en el compás cuatro y una cadencia auténtica en el ocho: la forma más común de la música occidental." },

"Relative minor — same notes, new home": {
  t: "Relativa menor — mismas notas, nueva casa",
  f: "C mayor ↔ A menor",
  c: "Cada tonalidad mayor comparte sus siete notas con una tonalidad menor cuya tónica es el sexto grado, tres semitonos abajo. Mismas notas, mismos siete acordes, misma armadura — distinto centro de gravedad.",
  w: "Te duplica gratis el conocimiento de tonalidades y explica cómo una canción puede cambiar de ánimo sin cambiar una sola nota. También es la manera más común de contrastar una estrofa con un estribillo.",
  o: "Para las doce tonalidades mayores, di la relativa menor al instante, en los dos sentidos. Después toma un loop I–IV–V y reescríbelo centrado en vi: acordes idénticos, sensación completamente distinta." },

"Parallel minor, and the two kinds of &ldquo;minor&rdquo;": {
  t: "La homónima menor, y los dos tipos de &ldquo;menor&rdquo;",
  f: "relativa: C ↔ Am   ·   homónima: C ↔ Cm",
  c: "La <b>relativa</b> menor conserva las notas y mueve la tónica (C mayor / A menor). La <b>homónima</b> menor conserva la tónica y cambia las notas (C mayor / C menor). Son relaciones completamente distintas y se confunden todo el tiempo.",
  w: "La relativa te da un intercambio suave entre tonalidades. La homónima te da el préstamo — que resulta ser la fuente más grande de color emocional de la música popular moderna (Etapa&nbsp;06).",
  o: "Toca C mayor y después A menor. Después C mayor y después C menor. Di en voz alta qué cambió exactamente en cada caso, en notas y en sensación." },

"Minor-key harmony and the raised 7th": {
  t: "Armonía en tonalidad menor y la 7ª ascendida",
  f: "i  ii°  ♭III  iv  v  ♭VI  ♭VII → pero V7",
  c: "Armoniza la menor natural y el quinto acorde sale menor, sin sensible, así que no tira hacia casa. Sube el séptimo grado (eso es la menor armónica) y V se vuelve mayor: una dominante de verdad, con gravedad de verdad.",
  w: "Las tonalidades menores no son tonalidades mayores de mal humor. Este único ajuste es la fuente de todo el sonido de la menor armónica y de buena parte del drama del clásico, el metal, el flamenco y la música de cine — y explica por qué las canciones en menor están llenas de acordes &ldquo;fuera de la tonalidad&rdquo;.",
  o: "En A menor toca i–iv–v–i, y después i–iv–V7–i. La diferencia es toda la lección. Después trata a la menor natural, la armónica y la melódica como tres proveedoras de acordes, no como tres escalas para correr." },

"The circle of fifths": {
  t: "El círculo de quintas",
  c: "Acomoda las doce notas de manera que cada una esté una quinta arriba de la anterior y se cierran en un círculo. Los vecinos comparten seis de sus siete notas. Muestra las armaduras, qué tonalidades son parientes cercanos, y el movimiento de fundamentales más fuerte que existe.",
  w: "Es el mapa del espacio armónico. Moverse poco por él suena inevitable; saltar de un lado al otro suena a sorpresa. Úsalo como brújula mientras escribes, no como póster en la pared.",
  o: "Dibújalo de memoria, las mayores por fuera y las relativas menores por dentro. Después toca ii–V–I por las doce tonalidades siguiéndolo, en los dos instrumentos, hasta que dejes de pensar." },

/* ---------- 03 ---------- */
"Root motion — the grammar underneath": {
  t: "Movimiento de fundamentales — la gramática de abajo",
  f: "bajar una 5ª · bajar una 3ª · subir una 2ª",
  c: "Tres tipos de movimiento entre fundamentales explican casi todo. <b>Bajar una quinta</b> (C→F) es el más fuerte y el que más empuja hacia adelante. <b>Bajar una tercera</b> (C→Am) es suave y comparte dos notas. <b>Subir una segunda</b> (C→Dm) es fresco y abrupto, y no comparte ninguna.",
  w: "Saber por qué una progresión empuja y otra flota te deja componer una sensación a propósito, en vez de buscarla a los tumbos.",
  o: "Escribe tres loops de cuatro acordes en la misma tonalidad, uno de cada tipo de movimiento, y tócalos uno atrás del otro. Después averigua de qué tipo están hechas principalmente tus progresiones favoritas." },

"The progressions that run the world": {
  t: "Las progresiones que gobiernan el mundo",
  c: "Un vocabulario corto y no negociable: <code>I–V–vi–IV</code>, <code>I–vi–IV–V</code>, <code>ii–V–I</code>, <code>I–IV–V</code>, <code>vi–IV–I–V</code>, <code>I–♭VII–IV</code>, <code>i–♭VII–♭VI–V</code>, el blues de doce compases, y la cadena de Pachelbel <code>I–V–vi–iii–IV–I–IV–V</code>.",
  w: "No son clichés para evitar: son estructuras portantes que tu oyente ya conoce en el cuerpo. Domínalas por completo, y después desvíate a propósito y no por accidente.",
  o: "Toca todas estas en tres tonalidades en los dos instrumentos, leyendo solo números romanos, hasta que sean reflejo. Después encuentra tres canciones reales para cada una y anota qué hace distintas entre sí a esas tres." },

"Diatonic substitution": {
  t: "Sustitución diatónica",
  f: "I ↔ iii ↔ vi   ·   IV ↔ ii   ·   V ↔ vii°",
  c: "Los acordes que están a distancia de tercera comparten dos de sus tres notas, así que pueden reemplazarse entre sí. La familia de tónica es I, iii y vi; la de subdominante es IV y ii; la de dominante es V y vii°.",
  w: "Así recoloreas una progresión sin romper su significado. I–IV–V–I se vuelve iii–ii–V–I: la misma frase funcional, otro clima emocional.",
  o: "Toma I–V–vi–IV y genera cinco variantes sustituyendo un acorde por vez. Mantén la función idéntica en cada caso y escucha solamente el cambio de color." },

"Harmonic rhythm": {
  t: "Ritmo armónico",
  c: "Qué tan <em>rápido</em> cambian los acordes, y dónde caen los cambios respecto del compás. Uno por compás, dos por compás, uno cada dos compases, o un cambio que cae en el &ldquo;y&rdquo; del cuatro.",
  w: "Suele ser más decisivo que qué acordes elegiste. Frenarlo genera peso; acelerarlo hacia una cadencia genera urgencia; adelantar un cambio antes del tiempo fuerte genera groove.",
  o: "Toma un loop de cuatro acordes y tócalo con cuatro ritmos armónicos distintos. Los mismos acordes, cuatro canciones distintas. Después busca una canción cuyo estribillo funcione principalmente porque cambió el ritmo armónico." },

"Pedal point": {
  t: "Nota pedal",
  c: "Sostén una nota en el bajo — normalmente la tónica o la dominante — mientras cambian los acordes de arriba. Todo lo de arriba se vuelve color sobre un piso fijo, y la disonancia contra ese piso se vuelve tensión que controlas.",
  w: "Genera tensión y unidad al mismo tiempo, es la manera más barata de hacer sonar sofisticados a acordes simples, y está en todos lados en el cine, el ambient, el gospel y cualquier parte de guitarra con cuerdas al aire.",
  o: "Toca IV–V–vi–IV sobre un bajo de tónica constante y escucha qué distinto cae cada acorde. En guitarra, hazlo dejando sonar una cuerda al aire a través de las formas que van cambiando." },

"Loops versus journeys": {
  t: "Loops contra viajes",
  c: "Hay música que resuelve: tensión construida y liberada, cadencias, llegada. Y hay música que circula: un vamp de dos o cuatro acordes que nunca cadencia, donde el interés viene de la melodía, el ritmo y la textura.",
  w: "Son dos oficios distintos con reglas distintas. Aplicar pensamiento cadencial a música de loop, o al revés, es la razón más común de que una pieza se sienta mal de una manera que no puedes nombrar.",
  o: "Escribe la misma idea de ocho compases dos veces: una como frase que aterriza decidida en I, otra como loop que a propósito nunca resuelve. Fíjate cuál necesita una melodía más fuerte para sobrevivir." },

"Turnarounds": {
  t: "Turnarounds",
  c: "Una figura cadencial corta al final de una sección que te devuelve al principio. <code>I–vi–ii–V</code> en los standards, <code>V–IV–I–V</code> en el blues, y cien variantes más.",
  w: "La forma está hecha de repeticiones, y una repetición necesita bisagra. Un buen turnaround es la diferencia entre una sección que vuelve a dar la vuelta y un loop que simplemente arranca de nuevo.",
  o: "Aprende cinco turnarounds de memoria. Después pega cada uno al final de la misma progresión de ocho compases y escucha cómo cambia la forma de toda la sección." },

/* ---------- 04 ---------- */
"Seventh chords — the six types": {
  t: "Acordes de séptima — los seis tipos",
  f: "maj7 · 7 · m7 · m7♭5 · dim7 · mMaj7",
  c: "Apila una tercera más arriba de la quinta. <b>maj7</b> = 1 3 5 7. <b>7</b> (dominante) = 1 3 5 ♭7. <b>m7</b> = 1 ♭3 5 ♭7. <b>m7♭5</b> = 1 ♭3 ♭5 ♭7. <b>dim7</b> = 1 ♭3 ♭5 ♭♭7. <b>mMaj7</b> = 1 ♭3 5 7.",
  w: "La séptima es lo que hace que un acorde se incline. Las tríadas son estables y folclóricas; las séptimas son fluidas y van hacia adelante, y ahí viven el jazz, el soul, el R&amp;B, la bossa nova y la armonía de cine.",
  o: "Construye los seis tipos sobre las doce fundamentales solo con fórmulas, en los dos instrumentos. Después entrena la distinción de oído más valiosa de esta etapa: maj7 contra séptima dominante, con los ojos cerrados." },

"The diatonic sevenths": {
  t: "Las séptimas diatónicas",
  f: "Imaj7  iim7  iiim7  IVmaj7  V7  vim7  viim7♭5",
  c: "Armoniza la escala mayor con cuatro notas en vez de tres y vuelve a salir una secuencia fija. Fíjate bien: existe exactamente un acorde de séptima dominante en la tonalidad, y está sobre el V.",
  w: "Ese único dato es una herramienta de diagnóstico. Un acorde de séptima dominante anuncia dónde está la casa — y una séptima dominante que no encaja significa que la música salió de la tonalidad, que es tu señal para ir a buscar material de la Etapa&nbsp;06.",
  o: "Toca las siete séptimas diatónicas subiendo y bajando en las doce tonalidades. Después abre cualquier chart, encuentra los acordes dominantes, y úsalos para deducir la tonalidad y las tonalidades pasajeras." },

"ii – V – I": {
  t: "ii – V – I",
  f: "Dm7 → G7 → Cmaj7",
  c: "Subdominante, dominante, tónica — comprimidos en tres acordes con la conducción de voces más suave posible. La 7ª de cada acorde cae un semitono y se vuelve la 3ª del siguiente.",
  w: "Es el átomo de la armonía del jazz y aparece constantemente en el pop, el soul y la bossa. Aprenderlo en las doce tonalidades es la entrada estándar a tocar sobre cambios, y el ejercicio te enseña conducción de voces quieras o no.",
  o: "Toca ii–V–I en las doce tonalidades con voicings de shell, mirando cómo se mueven las notas guía por semitono. Alrededor del círculo de quintas, manos separadas y después juntas. Este ejercicio solo ya vale meses." },

"The tritone inside the dominant": {
  t: "El tritono adentro de la dominante",
  f: "En G7: B y F",
  c: "En cualquier acorde de séptima dominante, la 3ª y la ♭7 están a distancia de tritono — tres tonos, el intervalo más inestable que hay. En G7 son B y F. B quiere subir a C, F quiere bajar a E, y juntas te dejan parado en C mayor.",
  w: "Este es el mecanismo detrás de las cadencias, las dominantes secundarias y la sustitución de tritono. Entiende este único intervalo y tres temas posteriores se vuelven obvios en vez de memorizados.",
  o: "Toca solamente B y F, sin fundamental ni quinta, y después resuélvelos a C y E. Acabas de tocar una cadencia completa con dos notas. Esa es también la semilla de todos los voicings de shell que vas a usar." },

"Guide tones — the 3rd and the 7th are the chord": {
  t: "Notas guía — la 3ª y la 7ª son el acorde",
  c: "La fundamental suele ser trabajo del bajista y la quinta suele ser redundante. La 3ª te dice mayor o menor; la 7ª te dice séptima mayor o dominante. Esas dos notas llevan toda la identidad.",
  w: "Así tocas armonía rica con dos dedos, así acompañas sin chocar con nadie, y así construyes líneas improvisadas que dibujan los cambios en vez de solamente encajar en la tonalidad.",
  o: "Toca un tema entero usando solo 3ª y 7ª — mano izquierda sola, o cuerdas cuatro y tres. Después toca la línea de notas guía como melodía a través de los cambios y nota que ya suena a solo." },

"Shells, rootless, drop-2 and drop-3": {
  t: "Shells, sin fundamental, drop-2 y drop-3",
  c: "No puedes tocar todo. En piano, los shells son fundamental–3ª–7ª; los voicings sin fundamental son 3–5–7–9 o 7–9–3–5. En guitarra, un voicing cerrado de cuatro notas es físicamente imposible, así que bajas una octava la segunda voz desde arriba (drop-2) o la tercera (drop-3) para que quede una forma real.",
  w: "Este es el puente práctico entre saber un acorde y poder tocarlo. El vocabulario de todo guitarrista de jazz es drop-2; el de todo pianista de jazz son los voicings sin fundamental. Ninguno de los dos es opcional.",
  o: "Guitarristas: drop-2 de maj7, 7, m7 y m7♭5 en los grupos de cuerdas 1-2-3-4 y 2-3-4-5, las cuatro inversiones. Pianistas: voicings sin fundamental A y B para ii–V–I en las doce tonalidades." },

"6ths, add9, and &ldquo;add&rdquo; versus &ldquo;extend&rdquo;": {
  t: "Sextas, add9, y &ldquo;agregar&rdquo; contra &ldquo;extender&rdquo;",
  f: "C6 = 1 3 5 6   ·   Cadd9 = 1 3 5 9",
  c: "Si el acorde no tiene séptima, la nota extra es un <em>add</em>. Si tiene séptima, la nota de arriba es una <em>tensión</em>. C6 y Am7 tienen las mismas cuatro notas: la nota del bajo decide cuál estás escuchando.",
  w: "Son los acordes lindos sin sonar a jazz: el brillo clásico del pop y el folk. Y la distinción entre agregar y extender te evita escribir cifrados que nadie más puede leer.",
  o: "Toma una canción y reemplaza cada acorde mayor por add9 o 6, y cada menor por m(add9). Después toca C6 sobre un bajo de C y sobre un bajo de A, y escucha cómo las mismas cuatro notas cambian de identidad." },

/* ---------- 05 ---------- */
"Extensions — 9, 11, 13": {
  t: "Tensiones — 9, 11, 13",
  f: "9 = 2 · 11 = 4 · 13 = 6, una octava arriba",
  c: "Sigue apilando terceras más allá de la séptima y llegas a la 9ª, la 11ª y la 13ª — la 2ª, la 4ª y la 6ª, una octava más arriba. Un acorde de trece tiene siete notas en la teoría; en la práctica tocas cuatro. Las tensiones implican todo lo que hay debajo: C13 ya significa que ahí adentro hay una ♭7.",
  w: "Acá vive el color. La diferencia entre un acorde correcto y uno hermoso suele ser una tensión, elegida a propósito.",
  o: "Toma Imaj7 y agrégale la 9ª, después la 13ª. Toma V7 y agrégale la 9ª, después la 13ª. Después decide qué notas sacar para que sea tocable: esa decisión es todo el arte." },

"What to omit, what to avoid": {
  t: "Qué omitir, qué evitar",
  c: "No toda tensión funciona en todo acorde: una 11ª natural choca feo contra la 3ª mayor, y por eso los acordes mayores llevan ♯11. Cuando te quedas sin dedos, saca primero la quinta y después la fundamental. Nunca saques la 3ª ni la 7ª: esas son el acorde.",
  w: "Saber qué dejar afuera es una habilidad más grande que saber qué agregar, y es la diferencia entre rico y embarrado. También es lo que permite que cuatro notas impliquen siete.",
  o: "Toca Cmaj7 con una 11ª natural adentro y haz una mueca. Tócalo con ♯11 y escucha cómo se abre. Después haz el voicing de un acorde de trece completo usando solo cuatro notas y justifica cada una en voz alta." },

"Altered dominants": {
  t: "Dominantes alteradas",
  f: "♭9 · ♯9 · ♯11 · ♭13",
  c: "Solo los acordes dominantes admiten alteraciones. Sube o baja la quinta y la novena y obtienes la inestabilidad máxima empujando hacia la tónica: 7♭9, 7♯9, 7♯11, y 7alt, donde se dobla todo lo que se puede doblar.",
  w: "Así haces que un acorde de V esté desesperado en vez de simplemente dispuesto. Es el sonido del jazz, de buena parte del soul y de la música de cine, y de un riff de guitarra muy famoso.",
  o: "Toca G7 → C. Después G7♭9 → C, después G7♯9 → C, después G7alt → C. Ordénalos por cuánto quieren moverse, y nota que mientras más alterados están, con más precisión apuntan a casa." },

"Slash chords and upper-structure triads": {
  t: "Acordes con bajo y tríadas superiores",
  f: "D/C · A♭/G · E/C",
  c: "Pon una tríada simple que ya conoces sobre una nota de bajo que no le pertenece. D sobre un bajo de C te da un sonido de mayor con novena y ♯11; A♭ sobre G te da una dominante alterada. Una tríada conocida más un bajo elegido es un acorde complejo que nunca tuviste que aprender.",
  w: "Es la ruta más rápida a armonía sofisticada usando formas que ya tienes, y es como se concibe realmente buena parte del pop moderno, el gospel y la armonía de cine: por capas, no apilando terceras.",
  o: "Sostén un C en el bajo y toca encima las doce tríadas mayores, una por una. Cataloga cuáles suenan hermosas, cuáles suenan extrañas, y ponle nombre al acorde resultante en cada caso." },

"Quartal harmony and clusters": {
  t: "Armonía cuartal y clusters",
  c: "Apila cuartas en vez de terceras (C–F–B♭–E♭) o junta segundas bien apretadas. El resultado no tiene identidad clara de mayor ni de menor: abierto, moderno, ambiguo, y se niega a resolver.",
  w: "Esta es la salida de emergencia de la armonía por terceras. Acá viven el jazz modal, McCoy Tyner, el scoring moderno y la guitarra ambient — y los dos instrumentos hacen estas formas con facilidad.",
  o: "Toca cuartas apiladas subiendo por una escala en el piano, y en la guitarra sobre las cuerdas cuatro-tres-dos. Nota que flotan en vez de resolver, y que la misma forma funciona sobre varios acordes distintos." },

"Register, spacing, and who plays what": {
  t: "Registro, espaciado, y quién toca qué",
  c: "El mismo voicing suena embarrado abajo y flaco arriba. Por debajo de más o menos dos octavas bajo el Do central, cualquier cosa más cerrada que una quinta se vuelve barro. Abre la parte grave, junta la aguda. Y lo que dupliques cambia el color, mientras que la nota del bajo cambia la función.",
  w: "Esto es arreglo, y es por qué acordes bien elegidos igual pueden sonar mal. El registro no es un detalle de terminación: es la mitad del sonido. Y si hay bajista, la mitad de tu voicing ya la está tocando otra persona.",
  o: "Toca un mismo voicing de cuatro notas en cuatro registros y encuentra dónde deja de entenderse. Después haz el voicing del mismo ii–V–I de tres maneras: piano solo, guitarra con bajista, y dos guitarras que no se dupliquen." },

/* ---------- 06 ---------- */
"Secondary dominants": {
  t: "Dominantes secundarias",
  f: "V7/V · V7/vi · V7/IV",
  c: "Cualquier acorde de la tonalidad puede tratarse como tónica pasajera y ser precedido por su propia dominante. En C: D7 → G es V7/V, E7 → Am es V7/vi, C7 → F es V7/IV. El acorde prestado dura un acorde y ya estás de vuelta en casa.",
  w: "El truco individual de mayor valor de todo este mapa. Agrega movimiento y sorpresa sin abandonar la tonalidad, y explica casi todos los momentos de &ldquo;¿por qué hay un acorde mayor raro acá?&rdquo; en las canciones que conoces.",
  o: "Toma una progresión diatónica común y mete una dominante secundaria antes de cada acorde, de a uno por vez. Después búscalas en canciones reales: cuando puedes oír una, las oyes en todos lados." },

"Secondary ii–Vs and dominant chains": {
  t: "ii–V secundarios y cadenas de dominantes",
  c: "Si puedes preceder un acorde con su V, puedes preceder ese V con su propio ii. Y una dominante puede resolver a otra dominante: E7–A7–D7–G7–C camina el círculo de quintas, cada acorde siendo la dominante del siguiente.",
  w: "Así generan los standards de jazz y las canciones de Tin Pan Alley esos tramos largos de movimiento que se sienten inevitables. Es también el tipo de empuje hacia adelante más satisfactorio que hay en la armonía.",
  o: "Escribe ocho compases que sean puras dominantes resolviendo unas en otras y finalmente en I. Después mete el ii antes de cada V y escucha cómo se suaviza todo sin perder el empuje." },

"Modal interchange — borrowed chords": {
  t: "Intercambio modal — acordes prestados",
  f: "iv · ♭VII · ♭VI · ♭III",
  c: "Róbale acordes a la homónima menor sin salir de mayor. Los cuatro grandes son <b>iv</b> (el cuatro menor — dolor instantáneo), <b>♭VII</b>, <b>♭VI</b> y <b>♭III</b>. También la tercera de Picardía: un I mayor cerrando una pieza en menor.",
  w: "Este es el sonido del subidón y el bajón emocional del pop moderno: una tonalidad mayor que de golpe duele. Muy barato de usar, efecto enorme, y es la respuesta honesta a &ldquo;¿cómo hago esta progresión menos aburrida?&rdquo;.",
  o: "Toma I–V–vi–IV y cambia IV por iv en la última vuelta. Después prueba I–♭VII–♭VI–♭VII. Esos dos movimientos van a aparecer en lo que escribas por el resto de tu vida." },

"Tritone substitution": {
  t: "Sustitución de tritono",
  f: "G7 → C  se vuelve  D♭7 → C",
  c: "Dos acordes de séptima dominante cuyas fundamentales están a un tritono contienen el mismo tritono: G7 y D♭7 tienen los dos B/C♭ y F. Como ese intervalo es lo que hace resolver a una dominante, cualquiera de los dos acordes puede hacer el trabajo.",
  w: "Es el movimiento clásico de rearmonización y la razón de que tantos temas de jazz tengan un ♭II7 justo antes de la tónica. Además hace que los bajos bajen cromáticamente, que es algo que casi nunca falla.",
  o: "Toca ii–V–I, y después ii–♭II7–I. Después sustituye todas las dominantes de un standard y mira lo que hace la línea de bajo por su cuenta." },

"Diminished chords as connective tissue": {
  t: "Acordes disminuidos como tejido conectivo",
  f: "C – ♯I°7 – Dm7 – G7 – C",
  c: "Un acorde dim7 divide la octava en cuatro partes iguales, así que es perfectamente simétrico: una forma, cuatro nombres posibles, cuatro maneras de resolver. Usado como acorde de paso hace subir el bajo cromáticamente — y un dim7 en realidad es una séptima dominante ♭9 sin su fundamental.",
  w: "Los acordes disminuidos son conectores puros: te dejan ir de cualquier lado a cualquier lado sin costuras. Darte cuenta de que ♯I°7 es simplemente V7♭9 del acorde siguiente colapsa un montón de misterio aparente en una sola idea.",
  o: "Toca C – C♯°7 – Dm7 – G7 – C y escucha el bajo. Después toma una forma de dim7 y muévela de a terceras menores: el mismo acorde, cuatro veces, con cuatro nombres distintos." },

"Modulation": {
  t: "Modulación",
  c: "Cuatro rutas prácticas hacia una tonalidad nueva: <b>acorde pivote</b> (usar un acorde que las dos tonalidades comparten y después cadenciar en la nueva), <b>directa</b> (simplemente arrancar la tonalidad nueva en un límite de sección), <b>preparación dominante</b> (V7 de la tonalidad destino), y el <b>subidón de un semitono</b> para el último estribillo.",
  w: "Así crece una pieza a lo largo de su duración en vez de repetirse. El cambio de tonalidad es la herramienta de tensión de mayor escala que tienes, y la única que el oyente siente como un evento y no como un detalle.",
  o: "Modula de C a G de tres maneras: por Am (vi en C, ii en G), por D7, y a la fuerza bruta. Después prueba una tonalidad lejana — C a E♭ — y busca un pivote que la haga sonar intencional." },

"Modal harmony — colour without cadence": {
  t: "Armonía modal — color sin cadencia",
  f: "Dórico i–IV · Mixolidio I–♭VII · Lidio I–II · Frigio i–♭II",
  c: "Un modo es una escala con otra tónica <em>y su propio movimiento de acordes característico</em>. El dórico es menor con 6ª natural, definido por i–IV. El mixolidio es mayor con ♭7, definido por I–♭VII. El lidio es mayor con ♯4, definido por I–II. El frigio es menor con ♭2, definido por i–♭II.",
  w: "La armonía modal te da un sabor definido sin tensión funcional, que es exactamente lo que necesita la música basada en loops. Y por fin responde qué quiere decir la gente con &ldquo;está en dórico&rdquo;: es una elección de acordes, no una escala para correr para arriba y para abajo.",
  o: "Para cada modo, toca su vamp de dos acordes durante dos minutos enteros y deja que tu oído absorba el color. Esa es toda la lección, y no funciona más rápido que en tiempo real." },

"Chromatic mediants": {
  t: "Mediantes cromáticas",
  f: "C → A♭ · C → E · C → E♭",
  c: "Ve a un acorde cuya fundamental está a distancia de tercera, que comparte una nota con tu acorde pero no pertenece a tu tonalidad. Sin dominante, sin cadencia, sin función: la misma escena iluminada desde otro ángulo.",
  w: "Este es el sonido de la música de cine, del asombro y la inquietud, y de buena parte del rock moderno. Así consigues drama sin nada de la maquinaria de la armonía funcional.",
  o: "Desde C mayor, toca las seis mediantes cromáticas y ordénalas por lo extrañas que se sienten. Elige tus dos favoritas y escribe un cue que viva solamente en esas." },

"Reharmonisation": {
  t: "Rearmonización",
  c: "Una nota de melodía pertenece a muchos acordes posibles. La caja de herramientas sistemática: sustituir diatónicamente, meter dominantes secundarias, agregarles el ii adelante, sustituir por tritono las dominantes, pedirle prestado a la homónima menor, o simplemente cambiar la nota del bajo.",
  w: "Es el examen que demuestra que entiendes la armonía en vez de recordarla, y la manera más rápida de convertir algo conocido en algo tuyo.",
  o: "Toma una melodía simple que todo el mundo conozca y rearmonízala tres veces: una jazzera, una cinematográfica, una modal. Sin tocar la melodía en ningún caso." },

/* ---------- 07 ---------- */
"Chord tones versus tensions": {
  t: "Notas del acorde contra tensiones",
  c: "Sobre cualquier acorde, las notas disponibles se dividen en notas del acorde (estables — aterriza acá), tensiones (color — pasa por ellas, o resuélvelas) y notas a evitar (chocan salvo que las manejes a propósito). Dónde cae una nota de melodía respecto del acorde de abajo <em>es</em> la emoción.",
  w: "Este es el puente de la armonía a la melodía y a la improvisación. También es cómo escribes una línea de arriba que encaja con los acordes en vez de pelearse con ellos por accidente.",
  o: "Sobre un acorde fijo, improvisa usando solo notas del acorde. Después solo tensiones. Después combínalas, resolviendo siempre una tensión en una nota del acorde, y nota que empezaste a sonar intencional." },

"Arpeggios — chords as melody": {
  t: "Arpegios — acordes como melodía",
  c: "Un arpegio es el acorde tocado nota por nota. Es la manera más confiable de producir una línea melódica que deletrea sola la armonía de abajo.",
  w: "Convierte todo lo que aprendiste sobre acordes directamente en improvisación y escritura melódica. Si puedes arpegiar una progresión limpio y en tiempo, ya puedes solear encima.",
  o: "Toca el arpegio de cada acorde de una progresión, subiendo y después bajando, en tiempo — y después conecta cada uno con la nota <em>más cercana</em> del acorde siguiente en vez de volver a su fundamental." },

"Scales, briefly": {
  t: "Escalas, en breve",
  c: "Cada acorde tiene un conjunto de notas que lo rodea. Los acordes mayores toman jónico o lidio, m7 toma dórico, V7 toma mixolidio, m7♭5 toma locrio, las dominantes alteradas toman la escala alterada. Las pentatónicas y las de blues funcionan ignorando casi todo esto y apoyándose en la ♭3.",
  w: "No necesitas dominar las escalas para dominar los acordes — pero sí conviene saber que las escalas se derivan del contexto armónico y no son una materia aparte. Deja esto en el estante hasta que realmente lo necesites, y ahí bájalo.",
  o: "Para una progresión que ya tocas, nombra la escala de cada acorde. No las practiques todavía. Solo mira la relación y guárdala." },

"Hear function before you name chords": {
  t: "Escucha la función antes de nombrar acordes",
  c: "Entrénate para reconocer I, IV, V y vi por el trabajo que están haciendo, no por identificar nombres de nota. Canta primero la línea de bajo: el movimiento de fundamentales es el esqueleto, y la mayoría de las veces te entrega el acorde.",
  w: "Componer e improvisar son actividades de oído que la teoría solo acompaña. El que escucha &ldquo;ese es un IV que se vuelve iv&rdquo; escribe más rápido que el que tiene que deducirlo en papel.",
  o: "Todos los días: toca un I, después un acorde diatónico al azar, y di su función antes de verificar. Después transcribe discos — primero la línea de bajo, siempre, y después la calidad de lo que va arriba." },

"Analyse everything you love": {
  t: "Analiza todo lo que te gusta",
  c: "Toma canciones que ya te mueven algo y escribe su armonía en números romanos, marcando la función de cada acorde y etiquetando todo lo prestado, secundario o sustituido.",
  w: "Esto cierra el círculo. Cada concepto de este mapa se vuelve real en el momento en que lo encuentras dentro de una canción que ya te importa — y acumulas un vocabulario robado personal en vez de uno genérico.",
  o: "Una canción por semana, para siempre. Lleva un cuaderno con cada progresión que te sorprendió y una nota de por qué exactamente te sorprendió." },

"Compose with constraints": {
  t: "Compón con restricciones",
  c: "Ponte una regla y escribe adentro de ella. Solo tres acordes. Solo movimiento de fundamentales por grados conjuntos. Tiene que haber un acorde prestado. Basado en loop, sin ninguna cadencia. Tiene que modular en el compás diecisiete.",
  w: "Las restricciones son la única manera confiable de convertir conocimiento en instinto. &ldquo;Escribe algo&rdquo; te deja agarrando los mismos cuatro acordes que ya conoces por el resto de tu vida.",
  o: "Una pieza de dieciséis compases con restricción por semana, armada alrededor del concepto que aprendiste más recientemente. Toca cada una en los dos instrumentos: van a estar en desacuerdo, y en ese desacuerdo es donde aprendes." }

},

caps: {
  "Twelve keys, each one half step above the last — then it starts again": "Doce teclas, cada una un semitono arriba de la anterior — y después vuelve a empezar",
  "C major — the ruler, on white keys only": "C mayor — la regla, solo en teclas blancas",
  "The seven degrees, then home": "Los siete grados, y después casa",
  "The first overtones of a low E: an E major triad appears by itself": "Los primeros armónicos de un E grave: aparece sola una tríada de E mayor",
  "C major": "C mayor",
  "C major, open position": "C mayor, posición abierta",
  "C minor — only the middle note moved": "C menor — solo se movió la nota del medio",
  "C minor (A-shape barre, 3rd fret)": "C menor (forma de A con cejilla, traste 3)",
  "Major, then minor": "Mayor, después menor",
  "C diminished": "C disminuido",
  "C augmented": "C aumentado",
  "C dim": "C dism",
  "C aug": "C aum",
  "Diminished, then augmented": "Disminuido, después aumentado",
  "C — root position": "C — estado fundamental",
  "C/E — 1st inversion": "C/E — 1ª inversión",
  "C/G — 2nd inversion": "C/G — 2ª inversión",
  "The same chord, three bass notes": "El mismo acorde, tres notas de bajo",
  "F/C — two voices moved one step, one stayed": "F/C — dos voces se movieron un paso, una se quedó",
  "I – IV – V – I with almost no motion": "I – IV – V – I casi sin movimiento",
  "Close": "Cerrado",
  "Open — the 3rd moved up an octave": "Abierto — la 3ª subió una octava",
  "C / 2nd inv.": "C / 2ª inv.",
  "C / root pos.": "C / estado fund.",
  "C / 1st inv.": "C / 1ª inv.",
  "C shape": "forma de C",
  "A shape": "forma de A",
  "G shape": "forma de G",
  "E shape": "forma de E",
  "D shape": "forma de D",
  "The seven chords of C major": "Los siete acordes de C mayor",
  "G7 → C: B rises to C, F falls to E": "G7 → C: B sube a C, F baja a E",
  "C natural minor — same tonic, three notes lowered": "C menor natural — misma tónica, tres notas bajadas",
  "C falls to B, F falls to E": "C baja a B, F baja a E",
  "Two notes, one full cadence": "Dos notas, una cadencia completa",
  "Dm7 shell": "shell de Dm7",
  "G7 shell — F falls a half step from C": "shell de G7 — F baja un semitono desde C",
  "Cmaj7 shell — B falls a half step from... nowhere. It arrived.": "shell de Cmaj7 — B baja un semitono desde... ningún lado. Llegó.",
  "Cmaj7 drop-2, root pos.": "Cmaj7 drop-2, estado fund.",
  "Cmaj7 drop-2, 1st inv.": "Cmaj7 drop-2, 1ª inv.",
  "Cmaj7 drop-2, 2nd inv.": "Cmaj7 drop-2, 2ª inv.",
  "C13 in full: seven notes, and you will play four": "C13 completo: siete notas, y vas a tocar cuatro",
  "Cmaj9, then C13": "Cmaj9, después C13",
  "Cmaj7(11) — the 11 grinds against the 3rd": "Cmaj7(11) — la 11ª raspa contra la 3ª",
  "Cmaj7♯11 — same region, completely different result": "Cmaj7♯11 — misma zona, resultado completamente distinto",
  "A♭ / G — an altered G7 with no effort": "A♭ / G — un G7 alterado sin esfuerzo",
  "Quartal stack from C": "Cuartas apiladas desde C",
  "D–G–C on strings 4-3-2": "D–G–C en las cuerdas 4-3-2",
  "C – D7 – G7 – C: one accidental changes everything": "C – D7 – G7 – C: una alteración cambia todo",
  "F major — IV in C": "F mayor — IV en C",
  "F minor — iv, borrowed from C minor": "F menor — iv, prestado de C menor",
  "G7 and D♭7 share their tritone": "G7 y D♭7 comparten su tritono",
  "C♯°7 — move it three frets and it is still the same chord": "C♯°7 — muévelo tres trastes y sigue siendo el mismo acorde"
},

/* flat dictionary applied to every table cell and header */
tx: {
  "major": "mayor", "minor": "menor", "dim": "dism",
  "Tonic": "Tónica", "Subdom": "Subdom", "Dom": "Dom",

  "Half steps": "Semitonos", "Interval": "Intervalo", "Short": "Abrev.",
  "From C": "Desde C", "What it does": "Qué hace",
  "Unison": "Unísono", "Minor 2nd": "2ª menor", "Major 2nd": "2ª mayor",
  "Minor 3rd": "3ª menor", "Major 3rd": "3ª mayor", "Perfect 4th": "4ª justa",
  "Tritone": "Tritono", "Perfect 5th": "5ª justa", "Minor 6th": "6ª menor",
  "Major 6th": "6ª mayor", "Minor 7th": "7ª menor", "Major 7th": "7ª mayor",
  "Octave": "Octava",
  "P1": "1ªJ", "m2": "2ªm", "M2": "2ªM", "m3": "3ªm", "M3": "3ªM", "P4": "4ªJ",
  "A4 / d5": "4ªA / 5ªd", "P5": "5ªJ", "m6": "6ªm", "M6": "6ªM",
  "m7": "7ªm", "M7": "7ªM", "P8": "8ªJ",
  "the hardest dissonance": "la disonancia más dura",
  "the 9th, an octave up": "la 9ª, una octava arriba",
  "makes a chord minor": "hace menor a un acorde",
  "makes a chord major": "hace mayor a un acorde",
  "the sus4, the 11th": "el sus4, la 11ª",
  "the unstable one — drives every dominant": "el inestable — mueve toda dominante",
  "the skeleton; power chords": "el esqueleto; power chords",
  "= ♯5 inverted": "= ♯5 invertida",
  "the 6th, the 13th": "la 6ª, la 13ª",
  "the dominant 7th": "la séptima dominante",
  "the leading tone": "la sensible",
  "same note, new register": "misma nota, otro registro",

  "Numeral": "Cifrado", "Chord": "Acorde", "Notes": "Notas", "Function": "Función",
  "Major": "Mayor", "Relative minor": "Relativa menor", "Key signature": "Armadura",

  "Form of A minor": "Forma de A menor", "What it gives you": "Qué te da",
  "Natural": "Natural", "Harmonic": "Armónica", "Melodic": "Melódica",

  "Progression": "Progresión", "In C": "En C", "Why it exists": "Por qué existe",
  "The axis. Half of modern pop.": "El eje. La mitad del pop moderno.",
  "Doo-wop, 50s ballads.": "Doo-wop, baladas de los 50.",
  "The atom of jazz.": "El átomo del jazz.",
  "Blues, rock, folk — pure function.": "Blues, rock, folk — función pura.",
  "The axis started on the minor.": "El eje empezado desde la menor.",
  "Its own universe.": "Un universo aparte.",
  "12-bar blues": "Blues de 12 compases",

  "Symbol": "Cifrado", "Formula": "Fórmula", "On C": "Sobre C", "Where it lives": "Dónde vive",
  "Tonic. Calm, floating, resolved but open.": "Tónica. Calma, flotando, resuelto pero abierto.",
  "Dominant. Contains a tritone. Wants to move.": "Dominante. Tiene un tritono. Quiere moverse.",
  "Half-diminished. The ii of a minor key.": "Semidisminuido. El ii de una tonalidad menor.",
  "Symmetrical. Pure connector, resolves four ways.": "Simétrico. Conector puro, resuelve de cuatro maneras.",
  "Harmonic minor's tonic. Noir, unease, Bond.": "La tónica de la menor armónica. Noir, inquietud, Bond.",

  "In C major": "En C mayor", "Note": "Nota",
  "A7 is V7 of D": "A7 es el V7 de D", "B7 is V7 of E": "B7 es el V7 de E",
  "the tonic itself turns dominant": "la propia tónica se vuelve dominante",
  "the most common of all": "la más común de todas",
  "the one that sounds like sunrise": "la que suena a amanecer",

  "The minor four. Instant ache under a major key.": "El cuatro menor. Dolor instantáneo bajo una tonalidad mayor.",
  "Weight, cinema, the pre-final-chorus drop.": "Peso, cine, la caída antes del último estribillo.",
  "Darkens the approach to V.": "Oscurece la llegada al V.",
  "A minor piece ending major. Old trick, still works.": "Una pieza en menor terminando en mayor. Truco viejo, sigue funcionando.",
  "C in A minor": "C en A menor",

  "Mode": "Modo", "Base": "Base", "Characteristic note": "Nota característica",
  "Defining move": "Movimiento que lo define", "Sound": "Sonido",
  "Ionian": "Jónico", "Dorian": "Dórico", "Phrygian": "Frigio", "Lydian": "Lidio",
  "Mixolydian": "Mixolidio", "Aeolian": "Eólico", "Locrian": "Locrio",
  "the reference": "la referencia",
  "hopeful minor; funk, folk, Santana": "menor esperanzado; funk, folk, Santana",
  "spanish, menacing": "español, amenazante",
  "wonder, floating; film": "asombro, flotar; cine",
  "rock, blues, celtic": "rock, blues, celta",
  "natural minor": "menor natural",
  "theoretical; no stable tonic": "teórico; sin tónica estable",

  "CLOCKWISE": "SENTIDO HORARIO", "= UP A 5th": "= SUBE UNA 5ª",
  "Triad": "Tríada", "Seventh": "Séptima",
  "Minor, but soft — the default minor of jazz and soul.": "Menor, pero suave — el menor por defecto del jazz y el soul.",
  "Mixolydian rock. Borrowed ♭VII.": "Rock mixolidio. ♭VII prestado.",
  "Andalusian. Flamenco, metal, film.": "Andaluza. Flamenco, metal, cine.",
  "Pachelbel. Descending, endless.": "Pachelbel. Descendente, interminable.",
  "Rock\u0027s favourite. Mixolydian, unresolved lift.": "La favorita del rock. Mixolidio, elevación sin resolver.",
  "Sudden distance. Often paired with ♭VI.": "Distancia repentina. Suele ir junto a ♭VI.",
  "I (Picardy)": "I (Picardía)",
  "natural 6": "6ª natural",
  "1 3 ♭7 + bent 5ths & 9ths": "1 3 ♭7 + quintas y novenas dobladas"
},

/* long strings that sit outside tables */
notes: {
  "Natural notes only — the landmarks. Everything else is one fret either side of these. C and E highlighted so the octave shapes stand out.":
    "Solo las notas naturales — las referencias. Todo lo demás está a un traste de alguna de estas. C y E resaltadas para que se vean las formas de octava.",
  "The default sentence is T → S → D → T. Any chord can be swapped for another in the same family without changing the meaning of the sentence.":
    "La frase por defecto es T → S → D → T. Cualquier acorde puede cambiarse por otro de la misma familia sin cambiar el significado de la frase.",
  "Treat these as three chord suppliers for one key, not three scales to practise. Real minor-key music mixes all three freely.":
    "Trátalas como tres proveedoras de acordes de una misma tonalidad, no como tres escalas para practicar. La música real en menor las mezcla libremente.",
  "Home. Rest. Nothing owed.": "Casa. Reposo. No se debe nada.",
  "Departure. Motion away from home.": "Salida. Movimiento alejándose de casa.",
  "Tension. Contains the leading tone. Demands the tonic.": "Tensión. Contiene la sensible. Exige la tónica.",
  "i ii° ♭III iv v ♭VI ♭VII — no leading tone, no pull":
    "i ii° ♭III iv v ♭VI ♭VII — sin sensible, sin tirón",
  "a real <b>V</b> and <b>V7</b>, plus vii°7 and the ♭VI–V flamenco step":
    "un <b>V</b> y un <b>V7</b> de verdad, más vii°7 y el paso flamenco ♭VI–V",
  "IV major and ii minor — smooths the gap harmonic minor opens":
    "IV mayor y ii menor — suaviza el hueco que abre la menor armónica",
  "Modal interchange note": "—"
}

};
