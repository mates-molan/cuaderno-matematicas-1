// =========================================================================
// DATOS DEL TEMA 3: TRIGONOMETRÍA PLANA Y RESOLUCIÓN DE TRIÁNGULOS
// =========================================================================
window.TEMAS_DATA = window.TEMAS_DATA || {};
window.TEMAS_DATA[3] = {
  "id": 3,
  "titulo": "Tema 3: Trigonometría Plana y Resolución de Triángulos",
  "evaluacion": "2.ª Evaluación",
  "sesiones_impartidas": 7,
  "apuntes_pdf": "pdf/Apuntes_Tema3_Trigonometria_1Bach.pdf?v=20261203_2254",
  "ejercicios_pdf": "pdf/Ficha_Problemas_Tema3_Trigonometria_1Bach.pdf?v=20261203_2254",
  "repaso_pdf": null,
  "repaso_solucionario_pdf": null,
  "tareas_classroom": [
    {
      "id": "Tarea-05",
      "numero": 5,
      "titulo": "Tarea de Navidad: Razones trigonométricas, distancias y arcos",
      "fecha_asignacion": "17 de Diciembre de 2026",
      "fecha_limite": "Miércoles 6 de Enero de 2027 (20:00 h)",
      "estado": "activa",
      "pdf_tarea": "pdf/Tarea_Navidad_Tema3_Trigonometria_1Bach.pdf",
      "pdf_solucionario": null,
      "aviso_solucionario": "Soluciones breves incluidas en la última página del PDF para autocomprobación (lo que se evalúa es el desarrollo completo)",
      "criterios_entrega": "Empezaremos la tarea en clase los últimos días antes de las vacaciones para resolver dudas y el resto lo terminas en casa. Es un trabajo individual a mano en tu libreta o en folios, con letra clara, esquemas obligatorios en los bloques 2 y 3, procedimiento completo y unidades. Escanea o fotografía las hojas y súbelas en un único archivo PDF ordenado y legible a Google Classroom antes del miércoles 6 de enero de 2027 a las 20:00 h.",
      "ejercicios_incluidos": [
        "Bloque 1 (Ejercicios 1 al 3): Razones de cualquier ángulo sin calculadora — reducción al primer cuadrante, ángulos no notables y cálculo exacto a partir de una razón.",
        "Bloque 2 (Ejercicios 4 al 9): Medir lo inalcanzable con triángulos rectángulos — la sombra del instituto, el faro y el velero, el chopo al otro lado del río, la antena entre dos amigos, la tirolina entre dos colinas y el dron y el campanario.",
        "Bloque 3 (Ejercicios 10 al 14): Arcos y radianes — el reloj de la torre, el horizonte desde el Teide, Eratóstenes mide la Tierra, la noria de la feria y la pista de atletismo."
      ]
    }
  ],
  "controles_test": [],
  "semanas_ejercicios": [],
  "sesiones": [
    {
      "numero": "1, 2, 3 y 4",
      "fecha": "Lunes 30 de Noviembre, Martes 1, Jueves 3 y Viernes 4 de Diciembre de 2026",
      "titulo": "El Círculo Vivo y Primeras Distancias: Radián, Razones Trigonométricas y Triángulos Rectángulos",
      "ejercicios": [
        {
          "numero": 1,
          "titulo": "Ejercicio 1: Del grado al radián y el movimiento circular",
          "referencia": "Punto 1.1 (Págs. 1 – 3, análogo a Ejemplo 1.1)",
          "enunciado": "Para trabajar en ciencias e ingeniería medimos los ángulos en <strong>radianes</strong> (la unidad natural de la circunferencia, donde $1\\text{ rad}$ corresponde a un arco cuya longitud coincide exactamente con el radio). Resuelve las siguientes situaciones:",
          "preguntas": [
            {
              "letra": "a)",
              "texto": "Expresa en radianes (como fracción exacta de $\\pi$, sin decimales) los ángulos: $30^\\circ$, $45^\\circ$, $60^\\circ$, $90^\\circ$, $120^\\circ$, $135^\\circ$, $150^\\circ$ y $270^\\circ$."
            },
            {
              "letra": "b)",
              "texto": "Expresa en grados sexagesimales los ángulos: $\\dfrac{5\\pi}{6}\\text{ rad}$, $\\dfrac{7\\pi}{4}\\text{ rad}$, $\\dfrac{4\\pi}{3}\\text{ rad}$ y $2\\text{ rad}$."
            },
            {
              "letra": "c)",
              "texto": "Una bicicleta de montaña lleva ruedas de $35\\text{ cm}$ de radio y recorre una senda recta de $140\\text{ metros}$. ¿Qué ángulo exacto (en radianes) y cuántas vueltas completas da cada rueda? Por otro lado, un brazo robótico rígido de $80\\text{ cm}$ de longitud, anclado en un eje fijo, gira un ángulo de $1{,}5\\text{ rad}$ de modo que su pinza describe una trayectoria circular. ¿Qué distancia recorre la pinza?"
            }
          ],
          "instruccion": "Conversión exacta grados–radianes y aplicación directa de la relación $s = r \\cdot \\alpha$:",
          "apartados": [
            {
              "letra": "a)",
              "texto": "<strong>Grados a radianes (usando $\\pi\\text{ rad} = 180^\\circ$ como fracción de media vuelta):</strong><br>$30^\\circ = \\dfrac{\\pi}{6}$, $\\;45^\\circ = \\dfrac{\\pi}{4}$, $\\;60^\\circ = \\dfrac{\\pi}{3}$, $\\;90^\\circ = \\dfrac{\\pi}{2}$, $\\;120^\\circ = \\dfrac{2\\pi}{3}$, $\\;135^\\circ = \\dfrac{3\\pi}{4}$, $\\;150^\\circ = \\dfrac{5\\pi}{6}$, $\\;270^\\circ = \\dfrac{3\\pi}{2}$.<div style='margin-top:10px;text-align:center;'><svg viewBox='0 0 360 150' style='max-width:360px;width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;'><circle cx='85' cy='80' r='52' fill='none' stroke='#cbd5e1' stroke-width='2'/><path d='M 85 80 L 137 80 A 52 52 0 0 0 113.1 36.2 Z' fill='#dbeafe' fill-opacity='0.6'/><line x1='85' y1='80' x2='137' y2='80' stroke='#2563eb' stroke-width='2.5'/><line x1='85' y1='80' x2='113.1' y2='36.2' stroke='#2563eb' stroke-width='2.5'/><path d='M 137 80 A 52 52 0 0 0 113.1 36.2' fill='none' stroke='#dc2626' stroke-width='3.2'/><text x='110' y='95' font-size='12' font-weight='700' fill='#2563eb'>r</text><text x='131' y='52' font-size='12' font-weight='700' fill='#dc2626'>s = r</text><text x='97' y='69' font-size='11' font-weight='700' fill='#0f172a'>1 rad</text><text x='85' y='143' text-anchor='middle' font-size='11' font-weight='700' fill='#334155'>1 rad ≈ 57,3°</text><circle cx='265' cy='80' r='52' fill='none' stroke='#cbd5e1' stroke-width='2'/><path d='M 317 80 A 52 52 0 0 0 213 80' fill='none' stroke='#059669' stroke-width='3'/><line x1='213' y1='80' x2='317' y2='80' stroke='#64748b' stroke-width='1.5' stroke-dasharray='4,3'/><circle cx='265' cy='80' r='2.5' fill='#0f172a'/><text x='265' y='44' text-anchor='middle' font-size='12' font-weight='700' fill='#059669'>π rad = 180°</text><text x='265' y='143' text-anchor='middle' font-size='11' font-weight='700' fill='#334155'>Media vuelta = π radios</text></svg></div>"
            },
            {
              "letra": "b)",
              "texto": "<strong>Radianes a grados (sustituyendo $\\pi\\text{ rad} = 180^\\circ$ o multiplicando por $\\dfrac{180^\\circ}{\\pi}$):</strong><br>$\\dfrac{5\\pi}{6} = \\dfrac{5 \\cdot 180^\\circ}{6} = \\mathbf{150^\\circ}$; $\\;\\dfrac{7\\pi}{4} = \\dfrac{7 \\cdot 180^\\circ}{4} = \\mathbf{315^\\circ}$; $\\;\\dfrac{4\\pi}{3} = \\dfrac{4 \\cdot 180^\\circ}{3} = \\mathbf{240^\\circ}$.<br>Para un ángulo sin $\\pi$: $2\\text{ rad} = 2 \\cdot \\dfrac{180^\\circ}{\\pi} = \\dfrac{360^\\circ}{\\pi} \\approx \\mathbf{114{,}59^\\circ}$ ($114^\\circ\\,35'\\,30''$)."
            },
            {
              "letra": "c)",
              "texto": "<strong>Bicicleta ($r = 35\\text{ cm} = 0{,}35\\text{ m}$, $s = 140\\text{ m}$):</strong> Como $s = r \\cdot \\alpha$, despejamos el ángulo en radianes:<br>$\\alpha = \\dfrac{s}{r} = \\dfrac{140}{0{,}35} = \\boldsymbol{400\\text{ rad}}$.<br>Como cada vuelta completa equivale a $2\\pi\\text{ rad}$, el número de vueltas es $\\dfrac{400}{2\\pi} = \\dfrac{200}{\\pi} \\approx 63{,}66$, es decir, <strong>$63$ vueltas completas</strong>.<br><strong>Brazo robótico ($r = 80\\text{ cm}$, $\\alpha = 1{,}5\\text{ rad}$):</strong> $s = r \\cdot \\alpha = 80 \\cdot 1{,}5 = \\boldsymbol{120\\text{ cm} = 1{,}2\\text{ m}}$."
            }
          ],
          "idea_clave": "Un radián no tiene por qué llevar escrito el símbolo $\\pi$: «$2\\text{ rad}$» significa simplemente un ángulo cuyo arco mide el doble del radio ($\\approx 114{,}59^\\circ$). En la fórmula $s = r \\cdot \\alpha$, el ángulo $\\alpha$ debe ir SIEMPRE en radianes y $s$ y $r$ en la misma unidad de longitud."
        },
        {
          "numero": 2,
          "titulo": "Ejercicio 2: Los ángulos notables sin memorizar tablas",
          "referencia": "Punto 1.3 (Págs. 4 – 5)",
          "enunciado": "En Bachillerato y PAU debemos trabajar con <strong>valores exactos con radicales</strong> (sin sustituir $\\sqrt{2}$ ni $\\sqrt{3}$ por decimales). A partir de dos figuras geométricas elementales, deduce sin usar calculadora las razones trigonométricas exactas de los ángulos notables del primer cuadrante:",
          "preguntas": [
            {
              "letra": "a)",
              "texto": "Dibuja un cuadrado de lado $1$ y traza una de sus diagonales. Deduce los valores exactos y racionalizados de $\\sin 45^\\circ$, $\\cos 45^\\circ$ y $\\tan 45^\\circ$."
            },
            {
              "letra": "b)",
              "texto": "Dibuja un triángulo equilátero de lado $2$ y divídelo por una de sus alturas en dos triángulos rectángulos iguales. Deduce los valores exactos y racionalizados del seno, coseno y tangente de $60^\\circ$ ($\\frac{\\pi}{3}$) y de $30^\\circ$ ($\\frac{\\pi}{6}$)."
            }
          ],
          "instruccion": "Deducción geométrica con el Teorema de Pitágoras y racionalización:",
          "apartados": [
            {
              "letra": "a)",
              "texto": "<strong>Ángulo de $45^\\circ = \\dfrac{\\pi}{4}$ (cuadrado de lado $1$):</strong> La diagonal mide $d = \\sqrt{1^2 + 1^2} = \\sqrt{2}$.<br>$\\sin 45^\\circ = \\dfrac{1}{\\sqrt{2}} = \\boldsymbol{\\dfrac{\\sqrt{2}}{2}}$, $\\;\\cos 45^\\circ = \\dfrac{1}{\\sqrt{2}} = \\boldsymbol{\\dfrac{\\sqrt{2}}{2}}$, $\\;\\tan 45^\\circ = \\dfrac{1}{1} = \\boldsymbol{1}$."
            },
            {
              "letra": "b)",
              "texto": "<strong>Ángulos de $60^\\circ = \\dfrac{\\pi}{3}$ y $30^\\circ = \\dfrac{\\pi}{6}$ (equilátero de lado $2$):</strong> La altura divide la base en $1$ y $1$, luego $h = \\sqrt{2^2 - 1^2} = \\sqrt{3}$.<br>• Para $60^\\circ$: $\\sin 60^\\circ = \\boldsymbol{\\dfrac{\\sqrt{3}}{2}}$, $\\;\\cos 60^\\circ = \\boldsymbol{\\dfrac{1}{2}}$, $\\;\\tan 60^\\circ = \\dfrac{\\sqrt{3}}{1} = \\boldsymbol{\\sqrt{3}}$.<br>• Para $30^\\circ$: $\\sin 30^\\circ = \\boldsymbol{\\dfrac{1}{2}}$, $\\;\\cos 30^\\circ = \\boldsymbol{\\dfrac{\\sqrt{3}}{2}}$, $\\;\\tan 30^\\circ = \\dfrac{1}{\\sqrt{3}} = \\boldsymbol{\\dfrac{\\sqrt{3}}{3}}$.<div style='margin-top:10px;text-align:center;'><svg viewBox='0 0 380 155' style='max-width:380px;width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;'><polygon points='35,125 125,125 125,35' fill='#eff6ff' stroke='#1e293b' stroke-width='2'/><rect x='35' y='35' width='90' height='90' fill='none' stroke='#cbd5e1' stroke-width='1.5' stroke-dasharray='4,3'/><line x1='35' y1='125' x2='125' y2='125' stroke='#2563eb' stroke-width='2.6'/><line x1='125' y1='125' x2='125' y2='35' stroke='#dc2626' stroke-width='2.6'/><line x1='35' y1='125' x2='125' y2='35' stroke='#0f172a' stroke-width='2.4'/><rect x='115' y='115' width='10' height='10' fill='none' stroke='#64748b' stroke-width='1.2'/><text x='80' y='142' text-anchor='middle' font-size='12' font-weight='700' fill='#2563eb'>1</text><text x='136' y='83' font-size='12' font-weight='700' fill='#dc2626'>1</text><text x='69' y='72' font-size='12' font-weight='700' fill='#0f172a'>√2</text><text x='56' y='118' font-size='11' font-weight='700' fill='#334155'>45°</text><text x='80' y='22' text-anchor='middle' font-size='11' font-weight='700' fill='#475569'>Cuadrado lado 1</text><polygon points='210,125 270,125 270,21' fill='#fef2f2' stroke='#1e293b' stroke-width='2'/><polygon points='270,125 330,125 270,21' fill='none' stroke='#cbd5e1' stroke-width='1.5' stroke-dasharray='4,3'/><line x1='210' y1='125' x2='270' y2='125' stroke='#2563eb' stroke-width='2.6'/><line x1='270' y1='125' x2='270' y2='21' stroke='#dc2626' stroke-width='2.6'/><line x1='210' y1='125' x2='270' y2='21' stroke='#0f172a' stroke-width='2.4'/><rect x='260' y='115' width='10' height='10' fill='none' stroke='#64748b' stroke-width='1.2'/><text x='240' y='142' text-anchor='middle' font-size='12' font-weight='700' fill='#2563eb'>1</text><text x='280' y='80' font-size='12' font-weight='700' fill='#dc2626'>√3</text><text x='227' y='69' font-size='12' font-weight='700' fill='#0f172a'>2</text><text x='224' y='117' font-size='11' font-weight='700' fill='#334155'>60°</text><text x='251' y='54' font-size='11' font-weight='700' fill='#334155'>30°</text><text x='270' y='14' text-anchor='middle' font-size='11' font-weight='700' fill='#475569'>Equilátero lado 2</text></svg></div>"
            }
          ],
          "idea_clave": "Si alguna vez dudas en un examen si $\\sin 30^\\circ$ es $\\frac{1}{2}$ o $\\frac{\\sqrt{3}}{2}$, basta dibujar mentalmente la mitad de un triángulo equilátero de lado $2$: frente al ángulo pequeño ($30^\\circ$) está el cateto corto ($1$), así que $\\sin 30^\\circ = \\frac{1}{2}$."
        },
        {
          "numero": 3,
          "titulo": "Ejercicio 3: Todas las razones trigonométricas a partir de un dato y su cuadrante",
          "referencia": "Puntos 1.2 – 1.3 (Págs. 3 – 6, análogo a Ejemplo 1.2)",
          "enunciado": "En la circunferencia goniométrica ($r = 1$), cada ángulo corresponde a un punto $P(\\cos\\alpha, \\sin\\alpha)$, por lo que el cuadrante determina el signo de cada razón. Sin hallar el ángulo en grados ni usar aproximaciones decimales, calcula todas las razones trigonométricas exactas (directas y recíprocas) en cada caso:",
          "preguntas": [
            {
              "letra": "a)",
              "texto": "Sabemos que $\\sin\\alpha = \\dfrac{3}{5}$ y que $\\alpha$ pertenece al segundo cuadrante ($\\dfrac{\\pi}{2} < \\alpha < \\pi$)."
            },
            {
              "letra": "b)",
              "texto": "Sabemos que $\\tan\\beta = 2$ y que $\\beta$ pertenece al tercer cuadrante ($\\pi < \\beta < \\dfrac{3\\pi}{2}$)."
            }
          ],
          "instruccion": "Identidades pitagóricas, elección rigurosa del signo según el cuadrante y cálculo de recíprocas:",
          "apartados": [
            {
              "letra": "a)",
              "texto": "<strong>Caso $\\alpha \\in \\text{II cuadrante}$ ($\\cos\\alpha < 0$, $\\sin\\alpha > 0$):</strong><br>Usando la identidad fundamental $\\sin^2\\alpha + \\cos^2\\alpha = 1$: $\\cos^2\\alpha = 1 - \\left(\\dfrac{3}{5}\\right)^2 = 1 - \\dfrac{9}{25} = \\dfrac{16}{25} \\implies \\cos\\alpha = \\pm\\dfrac{4}{5}$.<br>Como $\\alpha$ está en el II cuadrante (abscisa negativa), descartamos $+\\frac{4}{5}$ y elegimos $\\boldsymbol{\\cos\\alpha = -\\dfrac{4}{5}}$.<br>A partir de ahí: $\\boldsymbol{\\tan\\alpha} = \\dfrac{\\sin\\alpha}{\\cos\\alpha} = \\dfrac{3/5}{-4/5} = \\boldsymbol{-\\dfrac{3}{4}}$.<br><strong>Recíprocas:</strong> $\\boldsymbol{\\csc\\alpha} = \\dfrac{1}{\\sin\\alpha} = \\boldsymbol{\\dfrac{5}{3}}$, $\\;\\boldsymbol{\\sec\\alpha} = \\dfrac{1}{\\cos\\alpha} = \\boldsymbol{-\\dfrac{5}{4}}$, $\\;\\boldsymbol{\\cot\\alpha} = \\dfrac{1}{\\tan\\alpha} = \\boldsymbol{-\\dfrac{4}{3}}$."
            },
            {
              "letra": "b)",
              "texto": "<strong>Caso $\\beta \\in \\text{III cuadrante}$ ($\\cos\\beta < 0$, $\\sin\\beta < 0$, $\\tan\\beta > 0$):</strong><br>Usando la identidad pitagórica $1 + \\tan^2\\beta = \\sec^2\\beta = \\dfrac{1}{\\cos^2\\beta}$:<br>$1 + 2^2 = 5 = \\dfrac{1}{\\cos^2\\beta} \\implies \\cos^2\\beta = \\dfrac{1}{5} \\implies \\cos\\beta = \\pm\\dfrac{1}{\\sqrt{5}} = \\pm\\dfrac{\\sqrt{5}}{5}$.<br>En el III cuadrante el coseno es negativo: $\\boldsymbol{\\cos\\beta = -\\dfrac{\\sqrt{5}}{5}}$.<br>Para el seno: $\\boldsymbol{\\sin\\beta} = \\tan\\beta \\cdot \\cos\\beta = 2 \\cdot \\left(-\\dfrac{\\sqrt{5}}{5}\\right) = \\boldsymbol{-\\dfrac{2\\sqrt{5}}{5}}$ (comprobación: $\\frac{20}{25} + \\frac{5}{25} = 1$).<br><strong>Recíprocas:</strong> $\\boldsymbol{\\sec\\beta = -\\sqrt{5}}$, $\\;\\boldsymbol{\\csc\\beta} = \\dfrac{-5}{2\\sqrt{5}} = \\boldsymbol{-\\dfrac{\\sqrt{5}}{2}}$, $\\;\\boldsymbol{\\cot\\beta} = \\boldsymbol{\\dfrac{1}{2}}$.<div style='margin-top:10px;text-align:center;'><svg viewBox='0 0 380 165' style='max-width:380px;width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;'><line x1='20' y1='85' x2='165' y2='85' stroke='#94a3b8' stroke-width='1.2'/><line x1='92' y1='15' x2='92' y2='155' stroke='#94a3b8' stroke-width='1.2'/><circle cx='92' cy='85' r='55' fill='none' stroke='#cbd5e1' stroke-width='2'/><line x1='92' y1='85' x2='48' y2='85' stroke='#2563eb' stroke-width='3'/><line x1='48' y1='85' x2='48' y2='52' stroke='#dc2626' stroke-width='3'/><line x1='92' y1='85' x2='48' y2='52' stroke='#0f172a' stroke-width='2'/><circle cx='48' cy='52' r='3.5' fill='#0f172a'/><text x='70' y='101' text-anchor='middle' font-size='10.5' font-weight='700' fill='#2563eb'>cos = −4/5</text><text x='24' y='71' text-anchor='middle' font-size='10.5' font-weight='700' fill='#dc2626'>3/5</text><text x='92' y='14' text-anchor='middle' font-size='11' font-weight='700' fill='#334155'>a) α en II Cuadrante</text><line x1='205' y1='85' x2='360' y2='85' stroke='#94a3b8' stroke-width='1.2'/><line x1='282' y1='15' x2='282' y2='155' stroke='#94a3b8' stroke-width='1.2'/><circle cx='282' cy='85' r='55' fill='none' stroke='#cbd5e1' stroke-width='2'/><line x1='282' y1='85' x2='257.4' y2='85' stroke='#2563eb' stroke-width='3'/><line x1='257.4' y1='85' x2='257.4' y2='134.2' stroke='#dc2626' stroke-width='3'/><line x1='282' y1='85' x2='257.4' y2='134.2' stroke='#0f172a' stroke-width='2'/><circle cx='257.4' cy='134.2' r='3.5' fill='#0f172a'/><text x='255' y='76' text-anchor='middle' font-size='10' font-weight='700' fill='#2563eb'>cos &lt; 0</text><text x='232' y='118' text-anchor='middle' font-size='10' font-weight='700' fill='#dc2626'>sin &lt; 0</text><text x='324' y='132' text-anchor='middle' font-size='10' font-weight='700' fill='#059669'>tan β = 2</text><text x='282' y='14' text-anchor='middle' font-size='11' font-weight='700' fill='#334155'>b) β en III Cuadrante</text></svg></div>"
            }
          ],
          "idea_clave": "⚠️ Cuidado con la Casio: la tecla $\\sin^{-1}$ de la calculadora NO es la cosecante $\\csc\\alpha = \\frac{1}{\\sin\\alpha}$, sino el ángulo cuyo seno conoces ($\\arcsin$). Además, al despejar una raíz cuadrada siempre aparecen dos signos ($\\pm$): dibuja el cuadrante para elegir el correcto sin dudar."
        },
        {
          "numero": 4,
          "titulo": "Problema 4: La maniobra de la grúa en el puerto de Cartagena",
          "referencia": "Puntos 1.1 – 1.2 (Págs. 1 – 4, identidad fundamental y arco)",
          "enunciado": "Una grúa del puerto de Cartagena dispone de una pluma metálica de $25\\text{ metros}$ de longitud cuyo eje de giro está anclado en la torre a $4\\text{ metros}$ de altura sobre el muelle. Durante una operación de carga, la pluma queda elevada formando un ángulo agudo $\\alpha$ con la horizontal cuyo coseno es $\\cos\\alpha = \\dfrac{7}{25}$.",
          "preguntas": [
            {
              "letra": "a)",
              "texto": "Sin calcular el ángulo $\\alpha$ con la calculadora, determina la distancia horizontal exacta desde la torre hasta la vertical de la carga y la altura exacta a la que queda la punta de la pluma respecto al suelo del muelle."
            },
            {
              "letra": "b)",
              "texto": "A continuación, el operario eleva la pluma $30^\\circ$ adicionales manteniendo su longitud fija. ¿Qué distancia exacta (en metros, en función de $\\pi$, y aproximada a dos decimales) recorre la punta de la pluma durante ese giro?"
            }
          ],
          "instruccion": "Croquis del problema, obtención exacta del seno y longitud del arco recorrido:",
          "apartados": [
            {
              "letra": "a)",
              "texto": "<strong>Cálculo exacto de $\\sin\\alpha$ y dimensiones de la maniobra:</strong><br>Como $\\alpha$ es agudo ($0^\\circ < \\alpha < 90^\\circ$), sabemos que $\\sin\\alpha > 0$. Por la identidad fundamental:<br>$\\sin\\alpha = +\\sqrt{1 - \\cos^2\\alpha} = \\sqrt{1 - \\left(\\dfrac{7}{25}\\right)^2} = \\sqrt{1 - \\dfrac{49}{625}} = \\sqrt{\\dfrac{576}{625}} = \\dfrac{24}{25}$.<br>• <strong>Distancia horizontal desde la torre:</strong> $d = 25 \\cdot \\cos\\alpha = 25 \\cdot \\dfrac{7}{25} = \\boldsymbol{7\\text{ m}}$.<br>• <strong>Desnivel de la pluma sobre el eje:</strong> $\\Delta h = 25 \\cdot \\sin\\alpha = 25 \\cdot \\dfrac{24}{25} = 24\\text{ m}$.<br>• <strong>Altura total de la punta sobre el muelle:</strong> $H = 4 + 24 = \\boldsymbol{28\\text{ m}}$.<div style='margin-top:10px;text-align:center;'><svg viewBox='0 0 320 175' style='max-width:320px;width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;'><line x1='20' y1='155' x2='300' y2='155' stroke='#64748b' stroke-width='2'/><line x1='70' y1='155' x2='70' y2='130' stroke='#334155' stroke-width='4'/><line x1='70' y1='130' x2='135' y2='130' stroke='#2563eb' stroke-width='2.5' stroke-dasharray='4,3'/><line x1='135' y1='130' x2='135' y2='25' stroke='#dc2626' stroke-width='2.5' stroke-dasharray='4,3'/><line x1='70' y1='130' x2='135' y2='25' stroke='#0f172a' stroke-width='3'/><path d='M 135 25 A 123 123 0 0 0 84 8' fill='none' stroke='#059669' stroke-width='3'/><circle cx='70' cy='130' r='3.5' fill='#0f172a'/><circle cx='135' cy='25' r='3.5' fill='#dc2626'/><text x='44' y='146' font-size='11' font-weight='700' fill='#334155'>4 m</text><text x='102' y='145' text-anchor='middle' font-size='11' font-weight='700' fill='#2563eb'>d = 7 m</text><text x='163' y='82' font-size='11' font-weight='700' fill='#dc2626'>Δh = 24 m</text><text x='83' y='73' font-size='11' font-weight='700' fill='#0f172a'>25 m</text><text x='117' y='15' font-size='10.5' font-weight='700' fill='#059669'>+30° (s)</text><text x='88' y='123' font-size='11' font-weight='700' fill='#334155'>α</text><text x='235' y='148' font-size='10.5' fill='#64748b'>Muelle</text></svg></div>"
            },
            {
              "letra": "b)",
              "texto": "<strong>Arco recorrido en el giro adicional de $30^\\circ$:</strong><br>Convertimos el ángulo girado a radianes: $\\theta = 30^\\circ = \\dfrac{\\pi}{6}\\text{ rad}$.<br>Aplicamos $s = r \\cdot \\theta$ con $r = 25\\text{ m}$:<br>$s = 25 \\cdot \\dfrac{\\pi}{6} = \\boldsymbol{\\dfrac{25\\pi}{6}\\text{ m}} \\approx \\boldsymbol{13{,}09\\text{ m}}$."
            }
          ],
          "idea_clave": "Cuando un problema te da una razón trigonométrica en fracción (como $\\cos\\alpha = \\frac{7}{25}$), NO busques el ángulo con $\\arccos$ redondeando decimales: usa las identidades pitagóricas para obtener las distancias exactas sin perder precisión."
        },
        {
          "numero": 5,
          "titulo": "Problema 5: El acantilado de Cabo Tiñoso y el dron de rescate",
          "referencia": "Punto 2.1 (Págs. 9 – 10, elevación, depresión y razones trigonométricas)",
          "enunciado": "Desde lo alto de un acantilado vertical de $90\\text{ metros}$ sobre el mar, un puesto de rescate ve dos cosas en la misma línea recta mar adentro: una boya cerca de la costa, mirando hacia abajo con un ángulo de depresión de $60^\\circ$, y más lejos un velero averiado, mirando hacia abajo con un ángulo de depresión de $30^\\circ$.",
          "preguntas": [
            {
              "letra": "a)",
              "texto": "Calcula la distancia horizontal desde la base del acantilado hasta la boya, hasta el velero y la distancia que hay entre los dos (en valor exacto con raíces y aproximada al centímetro)."
            },
            {
              "letra": "b)",
              "texto": "Un dron de rescate sale desde lo alto del acantilado y vuela en línea recta hacia el velero a una velocidad constante de $15\\text{ m/s}$. ¿Cuántos metros recorre por el aire y cuántos segundos tarda en llegar?"
            }
          ],
          "instruccion": "Dibujo del acantilado, ángulos de depresión (siempre desde la horizontal), distancias horizontales y vuelo del dron:",
          "apartados": [
            {
              "letra": "a)",
              "texto": "<strong>Distancias horizontales con la tangente ($d_1 > 0$, $d_2 > 0$):</strong><br>El ángulo de depresión se mide <strong>respecto a la línea horizontal superior</strong> (nunca respecto a la pared vertical del acantilado). Por alternos internos, coincide con el ángulo de elevación desde el mar hacia lo alto:<br>• <strong>Distancia a la boya ($60^\\circ$):</strong> $\\tan 60^\\circ = \\dfrac{90}{d_1} \\implies \\sqrt{3} = \\dfrac{90}{d_1} \\implies d_1 = \\dfrac{90}{\\sqrt{3}} = \\dfrac{90\\sqrt{3}}{3} = \\boldsymbol{30\\sqrt{3}\\text{ m}} \\approx \\boldsymbol{51{,}96\\text{ m}}$.<br>• <strong>Distancia al velero ($30^\\circ$):</strong> $\\tan 30^\\circ = \\dfrac{90}{d_2} \\implies \\dfrac{\\sqrt{3}}{3} = \\dfrac{90}{d_2} \\implies d_2 = \\dfrac{270}{\\sqrt{3}} = \\boldsymbol{90\\sqrt{3}\\text{ m}} \\approx \\boldsymbol{155{,}88\\text{ m}}$.<br>• <strong>Distancia entre la boya y el velero:</strong> $d_2 - d_1 = 90\\sqrt{3} - 30\\sqrt{3} = \\boldsymbol{60\\sqrt{3}\\text{ m}} \\approx \\boldsymbol{103{,}92\\text{ m}}$.<div style='margin-top:10px;text-align:center;'><svg viewBox='0 0 390 196' style='max-width:390px;width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;'><polygon points='16,134 16,30 62,30 62,134' fill='#e2e8f0' stroke='#475569' stroke-width='1.6'/><line x1='62' y1='30' x2='350' y2='30' stroke='#94a3b8' stroke-width='1.5' stroke-dasharray='4,3'/><text x='350' y='22' text-anchor='end' font-size='10.5' font-weight='700' fill='#64748b'>Horizontal</text><line x1='62' y1='134' x2='372' y2='134' stroke='#0284c7' stroke-width='2.2'/><line x1='62' y1='30' x2='62' y2='134' stroke='#dc2626' stroke-width='2.6'/><text x='39' y='86' text-anchor='middle' font-size='11' font-weight='700' fill='#dc2626'>90 m</text><rect x='62' y='124' width='10' height='10' fill='none' stroke='#64748b' stroke-width='1.2'/><line x1='62' y1='30' x2='122' y2='134' stroke='#2563eb' stroke-width='2.1'/><line x1='62' y1='30' x2='242' y2='134' stroke='#059669' stroke-width='2.5'/><path d='M 118 30 A 56 56 0 0 1 110.5 58' fill='none' stroke='#059669' stroke-width='1.8'/><text x='124' y='47' font-size='10.5' font-weight='700' fill='#059669'>30°</text><path d='M 96 30 A 34 34 0 0 1 79 59.4' fill='none' stroke='#2563eb' stroke-width='1.8'/><text x='92' y='65' font-size='10.5' font-weight='700' fill='#2563eb'>60°</text><path d='M 100 134 A 22 22 0 0 1 111 114.9' fill='none' stroke='#2563eb' stroke-width='1.6'/><text x='89' y='127' font-size='10' font-weight='700' fill='#2563eb'>60°</text><path d='M 208 134 A 34 34 0 0 1 212.7 117' fill='none' stroke='#059669' stroke-width='1.6'/><text x='194' y='128' font-size='10' font-weight='700' fill='#059669'>30°</text><circle cx='62' cy='30' r='3.5' fill='#0f172a'/><circle cx='122' cy='134' r='3.8' fill='#2563eb'/><circle cx='242' cy='134' r='3.8' fill='#059669'/><text x='139' y='128' font-size='10.5' font-weight='700' fill='#2563eb'>Boya</text><text x='256' y='128' font-size='10.5' font-weight='700' fill='#059669'>Velero</text><text x='186' y='83' font-size='10.5' font-weight='700' fill='#059669'>L = 180 m (dron)</text><line x1='62' y1='148' x2='120' y2='148' stroke='#2563eb' stroke-width='1.4'/><line x1='124' y1='148' x2='242' y2='148' stroke='#334155' stroke-width='1.4'/><text x='91' y='162' text-anchor='middle' font-size='10' font-weight='700' fill='#2563eb'>d₁ = 30√3 m</text><text x='183' y='162' text-anchor='middle' font-size='10' font-weight='700' fill='#334155'>d₂ − d₁ = 60√3 m</text><line x1='62' y1='174' x2='242' y2='174' stroke='#059669' stroke-width='1.4'/><text x='152' y='188' text-anchor='middle' font-size='10.5' font-weight='700' fill='#059669'>d₂ = 90√3 m</text></svg></div>"
            },
            {
              "letra": "b)",
              "texto": "<strong>Distancia por el aire (hipotenusa $L$) y tiempo de vuelo:</strong><br>En el triángulo grande, el acantilado ($90\\text{ m}$) es el cateto opuesto al ángulo de $30^\\circ$ y el vuelo del dron es la hipotenusa $L$:<br>$\\sin 30^\\circ = \\dfrac{90}{L} \\implies \\dfrac{1}{2} = \\dfrac{90}{L} \\implies L = \\boldsymbol{180\\text{ m}}$.<br>A una velocidad constante de $15\\text{ m/s}$, el dron tarda:<br>$t = \\dfrac{180}{15} = \\boldsymbol{12\\text{ segundos}}$."
            }
          ],
          "idea_clave": "Ojo con la trampa clásica: el ángulo de depresión SIEMPRE se mide desde la horizontal hacia abajo, nunca desde la pared vertical. Si te equivocas, te saldrá la boya más lejos que el velero, lo cual contradice el enunciado."
        },
        {
          "numero": 6,
          "titulo": "Problema 6: El molino de viento de la sierra",
          "referencia": "Punto 2.1 (Págs. 10 – 11, doble observación en el mismo lado)",
          "enunciado": "Un grupo de técnicos quiere saber a qué altura del suelo está el centro de las aspas de un gran molino de viento situado al otro lado de una zona vallada a la que no pueden entrar. Para medirlo usan un aparato colocado sobre un trípode a $1{,}6\\text{ metros}$ del suelo. Desde un punto $A$ ven el centro de las aspas mirando hacia arriba con un ángulo de elevación de $30^\\circ$. Después caminan $80\\text{ metros}$ en línea recta hacia el molino hasta un punto $B$, desde donde el ángulo de elevación pasa a ser de $45^\\circ$.",
          "preguntas": [
            {
              "letra": "a)",
              "texto": "Calcula a qué altura sobre el suelo está el centro de las aspas (expresa primero la altura por encima del trípode en valor exacto con raíces y da después la altura total aproximada al centímetro)."
            },
            {
              "letra": "b)",
              "texto": "Cada aspa del molino mide $45\\text{ metros}$ de largo. ¿Cuál es la altura máxima a la que llega la punta cuando está arriba del todo y a qué altura queda del suelo cuando pasa por abajo? ¿Cumple la regla de dejar al menos $20\\text{ metros}$ libres hasta el suelo?"
            }
          ],
          "instruccion": "Sistema de dos tangentes (doble observación), racionalización del resultado y altura del trípode:",
          "apartados": [
            {
              "letra": "a)",
              "texto": "<strong>Planteamiento ($h > 0$ altura sobre el trípode, $x > 0$ distancia horizontal desde $B$ al molino):</strong><br>$\\begin{cases} \\tan 45^\\circ = \\dfrac{h}{x} & \\implies 1 = \\dfrac{h}{x} \\implies x = h \\\\[0.25cm] \\tan 30^\\circ = \\dfrac{h}{x + 80} & \\implies \\dfrac{\\sqrt{3}}{3} = \\dfrac{h}{h + 80} \\end{cases}$<br>Sustituimos $x = h$ y despejamos $h$ (recordando que $\\dfrac{\\sqrt{3}}{3} = \\dfrac{1}{\\sqrt{3}}$):<br>$\\dfrac{1}{\\sqrt{3}} = \\dfrac{h}{h + 80} \\implies h + 80 = \\sqrt{3}\\,h \\implies h(\\sqrt{3} - 1) = 80 \\implies h = \\dfrac{80}{\\sqrt{3} - 1}$.<br><strong>Racionalizamos con el conjugado (Tema 1):</strong><br>$h = \\dfrac{80(\\sqrt{3} + 1)}{(\\sqrt{3} - 1)(\\sqrt{3} + 1)} = \\dfrac{80(\\sqrt{3} + 1)}{3 - 1} = \\boldsymbol{40(\\sqrt{3} + 1)\\text{ m}} \\approx 109{,}28\\text{ m}$.<br><strong>Altura total sobre el suelo (sumando el trípode de $1{,}6\\text{ m}$):</strong><br>$H = 40(\\sqrt{3} + 1) + 1{,}6 \\approx 109{,}28 + 1{,}60 = \\boldsymbol{110{,}88\\text{ m}}$.<div style='margin-top:10px;text-align:center;'><svg viewBox='0 0 390 198' style='max-width:390px;width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;'><line x1='18' y1='160' x2='372' y2='160' stroke='#64748b' stroke-width='2'/><line x1='58' y1='144' x2='290' y2='144' stroke='#94a3b8' stroke-width='1.4' stroke-dasharray='4,3'/><line x1='82.4' y1='144' x2='82.4' y2='160' stroke='#475569' stroke-width='2'/><line x1='160' y1='144' x2='160' y2='160' stroke='#475569' stroke-width='2'/><line x1='266' y1='144' x2='266' y2='160' stroke='#475569' stroke-width='3'/><line x1='266' y1='38' x2='266' y2='144' stroke='#dc2626' stroke-width='2.6'/><line x1='266' y1='38' x2='281' y2='12' stroke='#64748b' stroke-width='2.6' stroke-linecap='round'/><line x1='266' y1='38' x2='236' y2='38' stroke='#64748b' stroke-width='2.6' stroke-linecap='round'/><line x1='266' y1='38' x2='281' y2='64' stroke='#64748b' stroke-width='2.6' stroke-linecap='round'/><line x1='82.4' y1='144' x2='266' y2='38' stroke='#2563eb' stroke-width='2.2'/><line x1='160' y1='144' x2='266' y2='38' stroke='#059669' stroke-width='2.2'/><rect x='256' y='134' width='10' height='10' fill='none' stroke='#64748b' stroke-width='1.2'/><path d='M 120.4 144 A 38 38 0 0 0 115.3 125' fill='none' stroke='#2563eb' stroke-width='1.8'/><text x='126' y='139' font-size='10.5' font-weight='700' fill='#2563eb'>30°</text><path d='M 188 144 A 28 28 0 0 0 179.8 124.2' fill='none' stroke='#059669' stroke-width='1.8'/><text x='193' y='138' font-size='10.5' font-weight='700' fill='#059669'>45°</text><circle cx='82.4' cy='144' r='3.2' fill='#2563eb'/><circle cx='160' cy='144' r='3.2' fill='#059669'/><circle cx='266' cy='38' r='4' fill='#0f172a'/><text x='69' y='142' font-size='11' font-weight='700' fill='#2563eb'>A</text><text x='149' y='142' font-size='11' font-weight='700' fill='#059669'>B</text><text x='294' y='41' font-size='10' font-weight='700' fill='#334155'>Centro aspas</text><text x='275' y='98' font-size='10.5' font-weight='700' fill='#dc2626'>h = 40(√3+1) m</text><text x='275' y='156' font-size='10' font-weight='700' fill='#475569'>1,6 m</text><line x1='82.4' y1='171' x2='158' y2='171' stroke='#0f172a' stroke-width='1.4'/><line x1='162' y1='171' x2='266' y2='171' stroke='#2563eb' stroke-width='1.4'/><text x='121' y='186' text-anchor='middle' font-size='10.5' font-weight='700' fill='#0f172a'>80 m</text><text x='214' y='186' text-anchor='middle' font-size='10.5' font-weight='700' fill='#2563eb'>x = h</text></svg></div>"
            },
            {
              "letra": "b)",
              "texto": "<strong>Recorrido de las aspas ($45\\text{ m}$ desde el centro a $110{,}88\\text{ m}$):</strong><br>• <strong>Altura máxima (aspa hacia arriba):</strong> $H_{\\max} = 110{,}88 + 45 = \\boldsymbol{155{,}88\\text{ m}}$.<br>• <strong>Altura mínima (aspa hacia abajo):</strong> $H_{\\min} = 110{,}88 - 45 = \\boldsymbol{65{,}88\\text{ m}}$.<br>Como $65{,}88\\text{ m} > 20\\text{ m}$, <strong>sí cumple la regla de seguridad</strong> con mucho margen."
            }
          ],
          "idea_clave": "Cuando no puedes acercarte a la base de un objeto alto, medir el ángulo desde dos puntos en línea te da un sistema de dos tangentes con dos incógnitas ($h$ y $x$). ¡Y nunca te olvides al final de sumar la altura del aparato o de los ojos del observador!"
        },
        {
          "numero": 7,
          "titulo": "Problema 7: El globo aerostático entre dos observadores",
          "referencia": "Punto 2.1 (Pág. 11, doble observación desde lados opuestos)",
          "enunciado": "Un globo aerostático está parado en el aire sobre un terreno llano, entre dos observadores $A$ y $B$ situados en el suelo a $1\\,200\\text{ metros}$ uno del otro (en la misma línea que pasa justo por debajo del globo). En el mismo momento, $A$ ve el globo mirando hacia arriba con un ángulo de elevación de $40^\\circ$, y $B$ lo ve con un ángulo de elevación de $55^\\circ$.",
          "preguntas": [
            {
              "letra": "a)",
              "texto": "Antes de hacer ninguna cuenta, ¿de quién está más cerca el globo, de $A$ o de $B$? Explica por qué en una frase."
            },
            {
              "letra": "b)",
              "texto": "Calcula a qué altura está el globo y la distancia por el suelo desde el punto situado justo debajo del globo hasta $A$ y hasta $B$ (redondea a las décimas)."
            },
            {
              "letra": "c)",
              "texto": "¿Qué distancia hay en línea recta por el aire desde el observador más cercano hasta el globo?"
            }
          ],
          "instruccion": "Predicción geométrica, sistema de dos tangentes con lados opuestos ($x$ y $1200 - x$) y despeje simbólico antes de usar la calculadora:",
          "apartados": [
            {
              "letra": "a)",
              "texto": "<strong>Predicción antes de calcular:</strong> Está <strong>más cerca de $B$</strong>, porque para mirar a la misma altura necesita levantar más la vista ($55^\\circ > 40^\\circ$): cuanto más empinado es el ángulo de elevación, menor es la distancia horizontal."
            },
            {
              "letra": "b)",
              "texto": "<strong>Altura del globo ($h > 0$) y distancias por el suelo ($0 < x < 1200$):</strong><br>Llamamos $x$ a la distancia por el suelo desde $A$ hasta el punto justo debajo del globo; entonces la distancia desde ese punto hasta $B$ es $1200 - x$:<br>$\\begin{cases} \\tan 40^\\circ = \\dfrac{h}{x} & \\implies h = x \\cdot \\tan 40^\\circ \\\\[0.25cm] \\tan 55^\\circ = \\dfrac{h}{1200 - x} & \\implies h = (1200 - x) \\cdot \\tan 55^\\circ \\end{cases}$<br>Igualamos $h$ y <strong>despejamos $x$ con las tangentes sin redondear todavía</strong>:<br>$x\\tan 40^\\circ = 1200\\tan 55^\\circ - x\\tan 55^\\circ \\implies x(\\tan 40^\\circ + \\tan 55^\\circ) = 1200\\tan 55^\\circ$<br>$x = \\dfrac{1200\\tan 55^\\circ}{\\tan 40^\\circ + \\tan 55^\\circ} \\approx \\boldsymbol{755{,}9\\text{ m}}$ (distancia desde $A$).<br>• <strong>Distancia desde $B$:</strong> $1200 - x \\approx \\boldsymbol{444{,}1\\text{ m}}$ (confirma la predicción: está más cerca de $B$).<br>• <strong>Altura del globo:</strong> $h = x \\cdot \\tan 40^\\circ \\approx 755{,}8846 \\cdot \\tan 40^\\circ \\approx \\boldsymbol{634{,}3\\text{ m}}$.<div style='margin-top:10px;text-align:center;'><svg viewBox='0 0 390 198' style='max-width:390px;width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;'><line x1='24' y1='152' x2='366' y2='152' stroke='#64748b' stroke-width='2'/><ellipse cx='206.6' cy='18' rx='10' ry='12' fill='#fef3c7' stroke='#d97706' stroke-width='1.8'/><line x1='202' y1='29' x2='204.5' y2='34' stroke='#92400e' stroke-width='1.2'/><line x1='211' y1='29' x2='208.5' y2='34' stroke='#92400e' stroke-width='1.2'/><rect x='203.6' y='34' width='6' height='4' fill='#92400e' rx='1'/><line x1='206.6' y1='38' x2='206.6' y2='152' stroke='#dc2626' stroke-width='2.2' stroke-dasharray='4,3'/><rect x='196.6' y='142' width='10' height='10' fill='none' stroke='#64748b' stroke-width='1.2'/><line x1='68' y1='152' x2='206.6' y2='36' stroke='#2563eb' stroke-width='2.2'/><line x1='288' y1='152' x2='206.6' y2='36' stroke='#059669' stroke-width='2.6'/><path d='M 102 152 A 34 34 0 0 0 94 130.1' fill='none' stroke='#2563eb' stroke-width='1.8'/><text x='106' y='146' font-size='10.5' font-weight='700' fill='#2563eb'>40°</text><path d='M 260 152 A 28 28 0 0 1 271.9 129.1' fill='none' stroke='#059669' stroke-width='1.8'/><text x='240' y='146' font-size='10.5' font-weight='700' fill='#059669'>55°</text><circle cx='68' cy='152' r='3.4' fill='#2563eb'/><circle cx='288' cy='152' r='3.4' fill='#059669'/><text x='54' y='155' font-size='11' font-weight='700' fill='#2563eb'>A</text><text x='297' y='155' font-size='11' font-weight='700' fill='#059669'>B</text><text x='199' y='98' text-anchor='end' font-size='10.5' font-weight='700' fill='#dc2626'>h ≈ 634,3 m</text><text x='258' y='88' font-size='10.5' font-weight='700' fill='#059669'>d ≈ 774,3 m</text><text x='135' y='168' text-anchor='middle' font-size='10' font-weight='700' fill='#2563eb'>x ≈ 755,9 m</text><text x='254' y='168' text-anchor='middle' font-size='10' font-weight='700' fill='#059669'>1200 − x ≈ 444,1 m</text><line x1='68' y1='178' x2='288' y2='178' stroke='#334155' stroke-width='1.4'/><text x='178' y='192' text-anchor='middle' font-size='10.5' font-weight='700' fill='#334155'>1 200 m</text></svg></div>"
            },
            {
              "letra": "c)",
              "texto": "<strong>Distancia directa por el aire desde $B$ (hipotenusa $d_B$):</strong><br>Usando el seno de $55^\\circ$ en el triángulo derecho (con la altura guardada sin redondear en la calculadora):<br>$\\sin 55^\\circ = \\dfrac{h}{d_B} \\implies d_B = \\dfrac{h}{\\sin 55^\\circ} \\approx \\dfrac{634{,}2625}{\\sin 55^\\circ} \\approx \\boldsymbol{774{,}3\\text{ m}}$.<br><em>Comprobación con el coseno:</em> $d_B = \\dfrac{1200 - x}{\\cos 55^\\circ} \\approx \\dfrac{444{,}1154}{\\cos 55^\\circ} \\approx 774{,}3\\text{ m}$ (¡coincide al milímetro!)."
            }
          ],
          "idea_clave": "Cuando los ángulos no son notables ($40^\\circ, 55^\\circ$), comprueba que tu calculadora científica está en modo DEG (grados) y despeja la fórmula completa antes de teclear: si redondeas $\\tan 40^\\circ$ y $\\tan 55^\\circ$ demasiado pronto, arrastrarás metros de error al resultado final."
        }
      ]
    },
    {
      "numero": "5, 6 y 7",
      "fecha": "Jueves 10, Viernes 11 y Jueves 17 de Diciembre de 2026",
      "titulo": "Reducción al Primer Cuadrante, Ángulos Mayores de 360° y Arranque de la Tarea de Navidad",
      "ejercicios": [
        {
          "numero": 1,
          "titulo": "Ejercicio 1: La tabla del primer cuadrante — Con ángulos hasta 45° controlas todo el círculo",
          "referencia": "Punto 1.3 (Págs. 5 – 7, simetrías visuales, complementarios y ángulos > 360°)",
          "enunciado": "A partir únicamente de la siguiente tabla de razones trigonométricas del primer cuadrante (sin usar la calculadora y dibujando un pequeño esquema de la circunferencia para justificar cada signo), calcula las razones indicadas:<div style='overflow-x:auto;margin-top:12px;'><table style='width:100%;max-width:520px;margin:0 auto;border-collapse:collapse;text-align:center;font-size:0.95rem;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;'><thead><tr style='background:#eff6ff;color:#1e293b;'><th style='padding:8px 10px;border:1px solid #cbd5e1;text-align:left;'>Ángulo $\\alpha$</th><th style='padding:8px 10px;border:1px solid #cbd5e1;'>$20^\\circ$</th><th style='padding:8px 10px;border:1px solid #cbd5e1;'>$30^\\circ$</th><th style='padding:8px 10px;border:1px solid #cbd5e1;'>$35^\\circ$</th><th style='padding:8px 10px;border:1px solid #cbd5e1;'>$45^\\circ$</th></tr></thead><tbody><tr><td style='padding:8px 10px;border:1px solid #cbd5e1;font-weight:700;color:#dc2626;text-align:left;'>$\\sin\\alpha$</td><td style='padding:8px 10px;border:1px solid #cbd5e1;'>$0{,}342$</td><td style='padding:8px 10px;border:1px solid #cbd5e1;'>$\\dfrac{1}{2}$</td><td style='padding:8px 10px;border:1px solid #cbd5e1;'>$0{,}574$</td><td style='padding:8px 10px;border:1px solid #cbd5e1;'>$\\dfrac{\\sqrt{2}}{2}$</td></tr><tr style='background:#f8fafc;'><td style='padding:8px 10px;border:1px solid #cbd5e1;font-weight:700;color:#2563eb;text-align:left;'>$\\cos\\alpha$</td><td style='padding:8px 10px;border:1px solid #cbd5e1;'>$0{,}940$</td><td style='padding:8px 10px;border:1px solid #cbd5e1;'>$\\dfrac{\\sqrt{3}}{2}$</td><td style='padding:8px 10px;border:1px solid #cbd5e1;'>$0{,}819$</td><td style='padding:8px 10px;border:1px solid #cbd5e1;'>$\\dfrac{\\sqrt{2}}{2}$</td></tr><tr><td style='padding:8px 10px;border:1px solid #cbd5e1;font-weight:700;color:#059669;text-align:left;'>$\\tan\\alpha$</td><td style='padding:8px 10px;border:1px solid #cbd5e1;'>$0{,}364$</td><td style='padding:8px 10px;border:1px solid #cbd5e1;'>$\\dfrac{\\sqrt{3}}{3}$</td><td style='padding:8px 10px;border:1px solid #cbd5e1;'>$0{,}700$</td><td style='padding:8px 10px;border:1px solid #cbd5e1;'>$1$</td></tr></tbody></table></div>",
          "preguntas": [
            {
              "letra": "a)",
              "texto": "$\\sin 160^\\circ$, $\\;\\cos 215^\\circ$, $\\;\\tan 145^\\circ$ y $\\;\\cos 330^\\circ$."
            },
            {
              "letra": "b)",
              "texto": "$\\cos 70^\\circ$, $\\;\\sin 55^\\circ$, $\\;\\sin 125^\\circ$ y $\\;\\cos 240^\\circ$."
            },
            {
              "letra": "c)",
              "texto": "$\\sin 740^\\circ$, $\\;\\cos(-35^\\circ)$, $\\;\\tan 930^\\circ$ y $\\;\\sin(-405^\\circ)$."
            }
          ],
          "instruccion": "Uso de las cuatro simetrías visuales (suplementarios, $+180^\\circ$, opuestos y complementarios) y reducción de vueltas:",
          "apartados": [
            {
              "letra": "a)",
              "texto": "<strong>Cuadrantes II, III y IV (distancia angular al eje horizontal $OX$):</strong><br>• $\\sin 160^\\circ$: $160^\\circ = 180^\\circ - 20^\\circ$ (II C, suplementario de $20^\\circ$, seno positivo) $\\implies +\\sin 20^\\circ = \\boldsymbol{0{,}342}$.<br>• $\\cos 215^\\circ$: $215^\\circ = 180^\\circ + 35^\\circ$ (III C, coseno negativo) $\\implies -\\cos 35^\\circ = \\boldsymbol{-0{,}819}$.<br>• $\\tan 145^\\circ$: $145^\\circ = 180^\\circ - 35^\\circ$ (II C, tangente negativa) $\\implies -\\tan 35^\\circ = \\boldsymbol{-0{,}700}$.<br>• $\\cos 330^\\circ$: $330^\\circ = 360^\\circ - 30^\\circ$ (IV C, coseno positivo) $\\implies +\\cos 30^\\circ = \\boldsymbol{\\dfrac{\\sqrt{3}}{2}}$."
            },
            {
              "letra": "b)",
              "texto": "<strong>Complementarios ($90^\\circ - \\alpha$, espejo en $y = x$: se intercambian seno y coseno):</strong><br>• $\\cos 70^\\circ$: como $70^\\circ = 90^\\circ - 20^\\circ$, $\\cos 70^\\circ = \\sin 20^\\circ = \\boldsymbol{0{,}342}$.<br>• $\\sin 55^\\circ$: como $55^\\circ = 90^\\circ - 35^\\circ$, $\\sin 55^\\circ = \\cos 35^\\circ = \\boldsymbol{0{,}819}$.<br>• $\\sin 125^\\circ$: primero al I C por suplementario ($125^\\circ = 180^\\circ - 55^\\circ$, II C $\\implies +\\sin 55^\\circ$), y como $55^\\circ$ es complementario de $35^\\circ$, $+\\sin 55^\\circ = \\cos 35^\\circ = \\boldsymbol{0{,}819}$.<br>• $\\cos 240^\\circ$: en el III C ($240^\\circ = 180^\\circ + 60^\\circ$, coseno negativo) $\\implies -\\cos 60^\\circ$; como $60^\\circ = 90^\\circ - 30^\\circ$, $-\\cos 60^\\circ = -\\sin 30^\\circ = \\boldsymbol{-\\dfrac{1}{2}}$.<div style='margin-top:10px;text-align:center;'><svg viewBox='0 0 390 175' style='max-width:390px;width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;'><line x1='25' y1='90' x2='165' y2='90' stroke='#94a3b8' stroke-width='1.2'/><line x1='95' y1='25' x2='95' y2='155' stroke='#94a3b8' stroke-width='1.2'/><circle cx='95' cy='90' r='52' fill='none' stroke='#cbd5e1' stroke-width='2'/><line x1='95' y1='90' x2='143.9' y2='72.2' stroke='#0f172a' stroke-width='2'/><line x1='95' y1='90' x2='46.1' y2='72.2' stroke='#d97706' stroke-width='2.2'/><line x1='143.9' y1='90' x2='143.9' y2='72.2' stroke='#dc2626' stroke-width='2.8'/><line x1='46.1' y1='90' x2='46.1' y2='72.2' stroke='#dc2626' stroke-width='2.8'/><line x1='46.1' y1='72.2' x2='143.9' y2='72.2' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='3,3'/><circle cx='143.9' cy='72.2' r='3' fill='#0f172a'/><circle cx='46.1' cy='72.2' r='3.2' fill='#d97706'/><text x='152' y='69' font-size='10.5' font-weight='700' fill='#0f172a'>20°</text><text x='28' y='69' font-size='10.5' font-weight='700' fill='#d97706'>160°</text><text x='95' y='16' text-anchor='middle' font-size='10.5' font-weight='700' fill='#334155'>Suplementarios (espejo Y)</text><text x='95' y='167' text-anchor='middle' font-size='10.5' font-weight='700' fill='#dc2626'>sin 160° = +sin 20° = 0,342</text><line x1='220' y1='90' x2='360' y2='90' stroke='#94a3b8' stroke-width='1.2'/><line x1='290' y1='25' x2='290' y2='155' stroke='#94a3b8' stroke-width='1.2'/><circle cx='290' cy='90' r='52' fill='none' stroke='#cbd5e1' stroke-width='2'/><line x1='248' y1='132' x2='334' y2='46' stroke='#94a3b8' stroke-width='1.3' stroke-dasharray='4,3'/><text x='337' y='45' font-size='9.5' fill='#64748b'>y = x</text><line x1='290' y1='90' x2='338.9' y2='72.2' stroke='#0f172a' stroke-width='2'/><line x1='290' y1='90' x2='307.8' y2='41.1' stroke='#d97706' stroke-width='2.2'/><line x1='338.9' y1='90' x2='338.9' y2='72.2' stroke='#dc2626' stroke-width='2.8'/><line x1='290' y1='90' x2='307.8' y2='90' stroke='#2563eb' stroke-width='3'/><line x1='307.8' y1='90' x2='307.8' y2='41.1' stroke='#2563eb' stroke-width='1.4' stroke-dasharray='3,2'/><circle cx='338.9' cy='72.2' r='3' fill='#0f172a'/><circle cx='307.8' cy='41.1' r='3.2' fill='#d97706'/><text x='345' y='73' font-size='10.5' font-weight='700' fill='#0f172a'>20°</text><text x='313' y='37' font-size='10.5' font-weight='700' fill='#d97706'>70°</text><text x='290' y='16' text-anchor='middle' font-size='10.5' font-weight='700' fill='#334155'>Complementarios (espejo y = x)</text><text x='290' y='167' text-anchor='middle' font-size='10.5' font-weight='700' fill='#2563eb'>cos 70° = sin 20° = 0,342</text></svg></div>"
            },
            {
              "letra": "c)",
              "texto": "<strong>Ángulos mayores de $360^\\circ$ y ángulos negativos (restar o sumar vueltas enteras):</strong><br>• $\\sin 740^\\circ$: $740^\\circ = 2 \\cdot 360^\\circ + 20^\\circ$ (2 vueltas completas) $\\implies \\sin 20^\\circ = \\boldsymbol{0{,}342}$.<br>• $\\cos(-35^\\circ)$: ángulo opuesto en IV C (el coseno es función par, mantiene su signo) $\\implies +\\cos 35^\\circ = \\boldsymbol{0{,}819}$.<br>• $\\tan 930^\\circ$: $930^\\circ = 2 \\cdot 360^\\circ + 210^\\circ$; como $210^\\circ = 180^\\circ + 30^\\circ$ (III C, tangente positiva) $\\implies +\\tan 30^\\circ = \\boldsymbol{\\dfrac{\\sqrt{3}}{3}}$.<br>• $\\sin(-405^\\circ)$: sumamos vueltas de $360^\\circ$: $-405^\\circ + 360^\\circ = -45^\\circ$ (equivale a $315^\\circ$, IV C, seno negativo) $\\implies -\\sin 45^\\circ = \\boldsymbol{-\\dfrac{\\sqrt{2}}{2}}$."
            }
          ],
          "idea_clave": "No hace falta memorizar tablas gigantes ni doce fórmulas: conociendo solo ángulos entre $0^\\circ$ y $45^\\circ$, la simetría complementaria ($90^\\circ - \\alpha$) te da los ángulos hasta $90^\\circ$, y los espejos de los ejes te dan toda la circunferencia y cualquier número de vueltas."
        },
        {
          "numero": 2,
          "titulo": "Ejercicio 2: Simetrías visuales sin calculadora — Grados, radianes, recíprocas y cálculo exacto",
          "referencia": "Punto 1.3 (Págs. 5 – 7, análogo a Ejemplo 1.3 y Ejercicio 3 de la Hoja)",
          "enunciado": "Apoyándote en la circunferencia goniométrica y en la siguiente tabla de ángulos notables (sin usar la calculadora científica), determina el valor exacto (con radicales y racionalizado cuando sea necesario) de las siguientes razones y expresiones:<div style='overflow-x:auto;margin-top:12px;'><table style='width:100%;max-width:560px;margin:0 auto;border-collapse:collapse;text-align:center;font-size:0.93rem;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;'><thead><tr style='background:#eff6ff;color:#1e293b;'><th style='padding:7px 9px;border:1px solid #cbd5e1;text-align:left;'>Grados</th><th style='padding:7px 9px;border:1px solid #cbd5e1;'>$0^\\circ$</th><th style='padding:7px 9px;border:1px solid #cbd5e1;'>$30^\\circ$</th><th style='padding:7px 9px;border:1px solid #cbd5e1;'>$45^\\circ$</th><th style='padding:7px 9px;border:1px solid #cbd5e1;'>$60^\\circ$</th><th style='padding:7px 9px;border:1px solid #cbd5e1;'>$90^\\circ$</th></tr><tr style='background:#f1f5f9;color:#334155;'><th style='padding:7px 9px;border:1px solid #cbd5e1;text-align:left;'>Radianes</th><th style='padding:7px 9px;border:1px solid #cbd5e1;'>$0$</th><th style='padding:7px 9px;border:1px solid #cbd5e1;'>$\\dfrac{\\pi}{6}$</th><th style='padding:7px 9px;border:1px solid #cbd5e1;'>$\\dfrac{\\pi}{4}$</th><th style='padding:7px 9px;border:1px solid #cbd5e1;'>$\\dfrac{\\pi}{3}$</th><th style='padding:7px 9px;border:1px solid #cbd5e1;'>$\\dfrac{\\pi}{2}$</th></tr></thead><tbody><tr><td style='padding:7px 9px;border:1px solid #cbd5e1;font-weight:700;color:#dc2626;text-align:left;'>$\\sin\\alpha$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;'>$0$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;'>$\\dfrac{1}{2}$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;'>$\\dfrac{\\sqrt{2}}{2}$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;'>$\\dfrac{\\sqrt{3}}{2}$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;'>$1$</td></tr><tr style='background:#f8fafc;'><td style='padding:7px 9px;border:1px solid #cbd5e1;font-weight:700;color:#2563eb;text-align:left;'>$\\cos\\alpha$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;'>$1$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;'>$\\dfrac{\\sqrt{3}}{2}$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;'>$\\dfrac{\\sqrt{2}}{2}$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;'>$\\dfrac{1}{2}$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;'>$0$</td></tr><tr><td style='padding:7px 9px;border:1px solid #cbd5e1;font-weight:700;color:#059669;text-align:left;'>$\\tan\\alpha$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;'>$0$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;'>$\\dfrac{\\sqrt{3}}{3}$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;'>$1$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;'>$\\sqrt{3}$</td><td style='padding:7px 9px;border:1px solid #cbd5e1;color:#64748b;font-size:0.85em;'>No existe</td></tr></tbody></table></div>",
          "preguntas": [
            {
              "letra": "a)",
              "texto": "$\\sin 135^\\circ$, $\\;\\tan(-150^\\circ)$, $\\;\\cos 1\\,020^\\circ$ y $\\;\\sec 1\\,200^\\circ$."
            },
            {
              "letra": "b)",
              "texto": "$\\cos\\dfrac{5\\pi}{6}$, $\\;\\tan\\dfrac{11\\pi}{6}$, $\\;\\sin\\dfrac{17\\pi}{4}$ y $\\;\\cos\\!\\left(-\\dfrac{7\\pi}{3}\\right)$."
            },
            {
              "letra": "c)",
              "texto": "Simplifica paso a paso y racionaliza el valor exacto de:<br><div style='text-align:center;margin:10px 0;font-size:1.15em;'>$E = \\dfrac{2\\sin 840^\\circ + \\cos 540^\\circ}{\\tan(-300^\\circ) - \\sin 270^\\circ}$</div>"
            }
          ],
          "instruccion": "Reducción visual en grados y radianes, extracción de múltiplos de $360^\\circ$ o $2\\pi$, razones recíprocas y racionalización:",
          "apartados": [
            {
              "letra": "a)",
              "texto": "<strong>Grados (cuadrantes, negativos, más de una vuelta y recíproca):</strong><br>• $\\sin 135^\\circ$: $135^\\circ = 180^\\circ - 45^\\circ$ (II C, seno $+$) $\\implies \\sin 45^\\circ = \\boldsymbol{\\dfrac{\\sqrt{2}}{2}}$.<br>• $\\tan(-150^\\circ)$: ¡Ojo a la trampa del negativo! Sumamos una vuelta: $-150^\\circ + 360^\\circ = 210^\\circ = 180^\\circ + 30^\\circ$ (III C, donde seno y coseno son ambos negativos, luego la tangente es $+$) $\\implies +\\tan 30^\\circ = \\boldsymbol{\\dfrac{\\sqrt{3}}{3}}$.<br>• $\\cos 1\\,020^\\circ$: $1\\,020^\\circ = 2 \\cdot 360^\\circ + 300^\\circ$; como $300^\\circ = 360^\\circ - 60^\\circ$ (IV C, coseno $+$) $\\implies +\\cos 60^\\circ = \\boldsymbol{\\dfrac{1}{2}}$.<br>• $\\sec 1\\,200^\\circ$: $1\\,200^\\circ = 3 \\cdot 360^\\circ + 120^\\circ$ (II C, ref. $60^\\circ$), así que $\\cos 120^\\circ = -\\dfrac{1}{2}$ y su recíproca es $\\sec 1\\,200^\\circ = \\dfrac{1}{-1/2} = \\boldsymbol{-2}$."
            },
            {
              "letra": "b)",
              "texto": "<strong>Radianes (buscando múltiplos enteros de $2\\pi$):</strong><br>• $\\cos\\dfrac{5\\pi}{6}$: $\\dfrac{5\\pi}{6} = \\pi - \\dfrac{\\pi}{6}$ ($150^\\circ$, II C, coseno $-$) $\\implies -\\cos\\dfrac{\\pi}{6} = \\boldsymbol{-\\dfrac{\\sqrt{3}}{2}}$.<br>• $\\tan\\dfrac{11\\pi}{6}$: $\\dfrac{11\\pi}{6} = 2\\pi - \\dfrac{\\pi}{6}$ ($330^\\circ$, IV C, tangente $-$) $\\implies -\\tan\\dfrac{\\pi}{6} = \\boldsymbol{-\\dfrac{\\sqrt{3}}{3}}$.<br>• $\\sin\\dfrac{17\\pi}{4}$: sacamos el mayor múltiplo par de $\\pi$ ($4\\pi = \\dfrac{16\\pi}{4}$): $\\dfrac{17\\pi}{4} = 4\\pi + \\dfrac{\\pi}{4}$ (2 vueltas completas) $\\implies \\sin\\dfrac{\\pi}{4} = \\boldsymbol{\\dfrac{\\sqrt{2}}{2}}$.<br>• $\\cos\\!\\left(-\\dfrac{7\\pi}{3}\\right)$: como el coseno es par, $\\cos\\!\\left(-\\dfrac{7\\pi}{3}\\right) = \\cos\\dfrac{7\\pi}{3} = \\cos\\!\\left(2\\pi + \\dfrac{\\pi}{3}\\right) = \\cos\\dfrac{\\pi}{3} = \\boldsymbol{\\dfrac{1}{2}}$."
            },
            {
              "letra": "c)",
              "texto": "<strong>Cálculo de cada pieza de $E$ por separado:</strong><br>• $\\sin 840^\\circ = \\sin(2 \\cdot 360^\\circ + 120^\\circ) = \\sin 120^\\circ = +\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$.<br>• $\\cos 540^\\circ = \\cos(360^\\circ + 180^\\circ) = \\cos 180^\\circ = -1$ (semieje negativo $X$).<br>• $\\tan(-300^\\circ) = \\tan(-300^\\circ + 360^\\circ) = \\tan 60^\\circ = \\sqrt{3}$ (¡cae en el I C, positivo!).<br>• $\\sin 270^\\circ = -1$ (semieje negativo $Y$).<br><strong>Sustituimos y racionalizamos con el conjugado (Tema 1):</strong><br>$E = \\dfrac{2 \\cdot \\dfrac{\\sqrt{3}}{2} + (-1)}{\\sqrt{3} - (-1)} = \\dfrac{\\sqrt{3} - 1}{\\sqrt{3} + 1} = \\dfrac{(\\sqrt{3} - 1)(\\sqrt{3} - 1)}{(\\sqrt{3} + 1)(\\sqrt{3} - 1)} = \\dfrac{3 - 2\\sqrt{3} + 1}{3 - 1} = \\dfrac{4 - 2\\sqrt{3}}{2} = \\boldsymbol{2 - \\sqrt{3}}$.<div style='margin-top:10px;text-align:center;'><svg viewBox='0 0 390 175' style='max-width:390px;width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;'><line x1='25' y1='90' x2='165' y2='90' stroke='#94a3b8' stroke-width='1.2'/><line x1='95' y1='25' x2='95' y2='155' stroke='#94a3b8' stroke-width='1.2'/><circle cx='95' cy='90' r='52' fill='none' stroke='#cbd5e1' stroke-width='2'/><line x1='95' y1='90' x2='69' y2='45' stroke='#dc2626' stroke-width='2.2'/><line x1='95' y1='90' x2='121' y2='45' stroke='#059669' stroke-width='2.2'/><circle cx='69' cy='45' r='3.4' fill='#dc2626'/><circle cx='121' cy='45' r='3.4' fill='#059669'/><circle cx='43' cy='90' r='3.4' fill='#2563eb'/><circle cx='95' cy='142' r='3.4' fill='#7c3aed'/><text x='56' y='40' text-anchor='end' font-size='9.5' font-weight='700' fill='#dc2626'>840°≡120°</text><text x='125' y='40' font-size='9.5' font-weight='700' fill='#059669'>−300°≡60°</text><text x='38' y='105' text-anchor='middle' font-size='9.5' font-weight='700' fill='#2563eb'>540°≡180°</text><text x='103' y='153' font-size='9.5' font-weight='700' fill='#7c3aed'>270°</text><text x='95' y='16' text-anchor='middle' font-size='10.5' font-weight='700' fill='#334155'>Ángulos reducidos de E</text><line x1='220' y1='90' x2='360' y2='90' stroke='#94a3b8' stroke-width='1.2'/><line x1='290' y1='25' x2='290' y2='155' stroke='#94a3b8' stroke-width='1.2'/><circle cx='290' cy='90' r='52' fill='none' stroke='#cbd5e1' stroke-width='2'/><line x1='290' y1='90' x2='245' y2='64' stroke='#2563eb' stroke-width='2'/><line x1='290' y1='90' x2='335' y2='116' stroke='#059669' stroke-width='2'/><line x1='290' y1='90' x2='326.8' y2='53.2' stroke='#dc2626' stroke-width='2'/><line x1='290' y1='90' x2='316' y2='135' stroke='#d97706' stroke-width='2'/><circle cx='245' cy='64' r='3.2' fill='#2563eb'/><circle cx='335' cy='116' r='3.2' fill='#059669'/><circle cx='326.8' cy='53.2' r='3.2' fill='#dc2626'/><circle cx='316' cy='135' r='3.2' fill='#d97706'/><text x='241' y='58' text-anchor='end' font-size='9.5' font-weight='700' fill='#2563eb'>5π/6</text><text x='331' y='48' font-size='9.5' font-weight='700' fill='#dc2626'>17π/4≡π/4</text><text x='341' y='121' font-size='9.5' font-weight='700' fill='#059669'>11π/6</text><text x='318' y='149' font-size='9.5' font-weight='700' fill='#d97706'>−7π/3≡−π/3</text><text x='290' y='16' text-anchor='middle' font-size='10.5' font-weight='700' fill='#334155'>Posición de los radianes (b)</text></svg></div>"
            }
          ],
          "idea_clave": "⚠️ Dos trampas clásicas: (1) un ángulo negativo como $-150^\\circ$ o $-300^\\circ$ NO da automáticamente una razón negativa —dibuja primero en qué cuadrante cae—; (2) en radianes mayores de $2\\pi$ se restan siempre múltiplos PARES de $\\pi$ ($2\\pi, 4\\pi, 6\\pi\\dots$), nunca un solo $\\pi$."
        },
        {
          "numero": 3,
          "titulo": "Ejercicio 3: El efecto espejo sin conocer el ángulo — Reducción algebraica",
          "referencia": "Puntos 1.2 – 1.3 (Págs. 3 – 7, identidades pitagóricas y simetrías en la circunferencia)",
          "enunciado": "De un ángulo agudo $\\alpha$ ($0^\\circ < \\alpha < 90^\\circ$) sabemos únicamente que $\\sin\\alpha = \\dfrac{5}{13}$.",
          "preguntas": [
            {
              "letra": "a)",
              "texto": "Sin hallar el ángulo $\\alpha$ con calculadora, calcula el valor exacto de $\\cos\\alpha$ y $\\tan\\alpha$, y a partir de ellos determina: $\\sin(180^\\circ - \\alpha)$, $\\;\\cos(180^\\circ + \\alpha)$, $\\;\\tan(-\\alpha)$, $\\;\\sin(90^\\circ - \\alpha)$, $\\;\\cos(360^\\circ + \\alpha)$ y $\\;\\sin(720^\\circ - \\alpha)$."
            },
            {
              "letra": "b)",
              "texto": "Reduce cada término al primer cuadrante y simplifica al máximo la expresión:<br><div style='text-align:center;margin:10px 0;font-size:1.12em;'>$M = \\dfrac{\\sin(180^\\circ - \\alpha) \\cdot \\cos(90^\\circ - \\alpha)}{\\tan(180^\\circ + \\alpha) \\cdot \\cot(360^\\circ - \\alpha)} - \\cos^2(540^\\circ + \\alpha)$</div>¿Cambiaría el resultado si partiéramos de cualquier otro ángulo agudo $\\alpha$? Razona tu respuesta."
            }
          ],
          "instruccion": "Cálculo exacto de $\\cos\\alpha$ y $\\tan\\alpha$, aplicación de las simetrías a un ángulo genérico $\\alpha$ y simplificación algebraica:",
          "apartados": [
            {
              "letra": "a)",
              "texto": "<strong>Razones de $\\alpha$ en el I cuadrante ($\\cos\\alpha > 0$, $\\tan\\alpha > 0$):</strong><br>$\\cos\\alpha = +\\sqrt{1 - \\left(\\dfrac{5}{13}\\right)^2} = \\sqrt{1 - \\dfrac{25}{169}} = \\sqrt{\\dfrac{144}{169}} = \\boldsymbol{\\dfrac{12}{13}}$, $\\quad \\tan\\alpha = \\dfrac{5/13}{12/13} = \\boldsymbol{\\dfrac{5}{12}}$.<br><strong>Aplicación directa de las simetrías visuales:</strong><br>• $\\sin(180^\\circ - \\alpha) = +\\sin\\alpha = \\boldsymbol{\\dfrac{5}{13}}$ (II C, suplementario).<br>• $\\cos(180^\\circ + \\alpha) = -\\cos\\alpha = \\boldsymbol{-\\dfrac{12}{13}}$ (III C, difieren en $180^\\circ$).<br>• $\\tan(-\\alpha) = -\\tan\\alpha = \\boldsymbol{-\\dfrac{5}{12}}$ (IV C, opuesto).<br>• $\\sin(90^\\circ - \\alpha) = +\\cos\\alpha = \\boldsymbol{\\dfrac{12}{13}}$ (I C, complementario).<br>• $\\cos(360^\\circ + \\alpha) = +\\cos\\alpha = \\boldsymbol{\\dfrac{12}{13}}$ (1 vuelta completa).<br>• $\\sin(720^\\circ - \\alpha) = \\sin(-\\alpha) = -\\sin\\alpha = \\boldsymbol{-\\dfrac{5}{13}}$ (2 vueltas menos $\\alpha$, IV C).<div style='margin-top:10px;text-align:center;'><svg viewBox='0 0 380 175' style='max-width:380px;width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;'><line x1='22' y1='90' x2='198' y2='90' stroke='#94a3b8' stroke-width='1.2'/><line x1='110' y1='18' x2='110' y2='162' stroke='#94a3b8' stroke-width='1.2'/><circle cx='110' cy='90' r='60' fill='none' stroke='#cbd5e1' stroke-width='2'/><rect x='54.6' y='66.9' width='110.8' height='46.2' fill='#eff6ff' fill-opacity='0.45' stroke='#64748b' stroke-width='1.3' stroke-dasharray='4,3'/><line x1='110' y1='90' x2='165.4' y2='66.9' stroke='#0f172a' stroke-width='2.2'/><line x1='110' y1='90' x2='54.6' y2='66.9' stroke='#d97706' stroke-width='1.8'/><line x1='110' y1='90' x2='54.6' y2='113.1' stroke='#d97706' stroke-width='1.8'/><line x1='110' y1='90' x2='165.4' y2='113.1' stroke='#d97706' stroke-width='1.8'/><circle cx='165.4' cy='66.9' r='3.5' fill='#0f172a'/><circle cx='54.6' cy='66.9' r='3.2' fill='#d97706'/><circle cx='54.6' cy='113.1' r='3.2' fill='#d97706'/><circle cx='165.4' cy='113.1' r='3.2' fill='#d97706'/><text x='172' y='65' font-size='10.5' font-weight='700' fill='#0f172a'>α</text><text x='49' y='62' text-anchor='end' font-size='9.5' font-weight='700' fill='#d97706'>180°−α</text><text x='49' y='125' text-anchor='end' font-size='9.5' font-weight='700' fill='#d97706'>180°+α</text><text x='171' y='123' font-size='9.5' font-weight='700' fill='#d97706'>−α</text><rect x='215' y='26' width='152' height='124' rx='8' fill='#ffffff' stroke='#cbd5e1' stroke-width='1.2'/><text x='291' y='45' text-anchor='middle' font-size='10.5' font-weight='700' fill='#1e293b'>Rectángulo de simetrías</text><text x='226' y='67' font-size='10' font-weight='700' fill='#0f172a'>I C (α): (+12/13, +5/13)</text><text x='226' y='88' font-size='10' font-weight='700' fill='#2563eb'>II C (180°−α): (−, +)</text><text x='226' y='109' font-size='10' font-weight='700' fill='#d97706'>III C (180°+α): (−, −)</text><text x='226' y='130' font-size='10' font-weight='700' fill='#dc2626'>IV C (−α): (+, −)</text></svg></div>"
            },
            {
              "letra": "b)",
              "texto": "<strong>Reducción de cada pieza al primer cuadrante:</strong><br>• $\\sin(180^\\circ - \\alpha) = +\\sin\\alpha$, $\\quad \\cos(90^\\circ - \\alpha) = +\\sin\\alpha$.<br>• $\\tan(180^\\circ + \\alpha) = +\\tan\\alpha$, $\\quad \\cot(360^\\circ - \\alpha) = -\\cot\\alpha = -\\dfrac{1}{\\tan\\alpha}$.<br>• $\\cos(540^\\circ + \\alpha) = \\cos(360^\\circ + 180^\\circ + \\alpha) = \\cos(180^\\circ + \\alpha) = -\\cos\\alpha$.<br>Al elevar al cuadrado: $\\cos^2(540^\\circ + \\alpha) = (-\\cos\\alpha)^2 = +\\cos^2\\alpha$ (¡y el signo menos de fuera sigue delante!).<br><strong>Sustitución y simplificación final:</strong><br>$M = \\dfrac{\\sin\\alpha \\cdot \\sin\\alpha}{\\tan\\alpha \\cdot \\left(-\\dfrac{1}{\\tan\\alpha}\\right)} - \\cos^2\\alpha = \\dfrac{\\sin^2\\alpha}{-1} - \\cos^2\\alpha = -\\sin^2\\alpha - \\cos^2\\alpha = -(\\sin^2\\alpha + \\cos^2\\alpha) = \\boldsymbol{-1}$.<br><strong>Conclusión:</strong> <strong>No cambia el resultado.</strong> Al simplificarse hasta $-(\\sin^2\\alpha + \\cos^2\\alpha) = -1$ por la identidad fundamental, la expresión vale siempre $-1$ para <strong>cualquier</strong> ángulo agudo $\\alpha$ (ni siquiera hacía falta usar el dato $\\frac{5}{13}$)."
            }
          ],
          "idea_clave": "Fíjate bien en $-\\cos^2(540^\\circ + \\alpha)$: primero reducimos la base ($-\\cos\\alpha$), después elevamos al cuadrado ($+\\cos^2\\alpha$) y al final aplicamos el signo menos que está fuera ($-\\cos^2\\alpha$). Las simetrías son identidades universales válidas para cualquier ángulo."
        },
        {
          "numero": 4,
          "titulo": "Problema 4: La centrifugadora de entrenamiento espacial",
          "referencia": "Puntos 1.1 – 1.3 (Págs. 1 – 9, ángulos > 360°, radianes negativos y Problema 1.4)",
          "enunciado": "En un centro de entrenamiento espacial, una cápsula está sujeta al extremo de un brazo horizontal de $8\\text{ metros}$ de radio centrado en el origen $O(0, 0)$. Al inicio de cada prueba, la cápsula parte del punto $P_0(8, 0)$ (ángulo $0^\\circ$).",
          "preguntas": [
            {
              "letra": "a)",
              "texto": "En la primera prueba, el brazo gira en sentido antihorario a velocidad constante de $150^\\circ$ por segundo durante $11\\text{ segundos}$. ¿Cuántas vueltas completas da, en qué ángulo entre $0^\\circ$ y $360^\\circ$ se detiene y cuáles son las coordenadas exactas $(x, y)$ del punto de parada $P_1$?"
            },
            {
              "letra": "b)",
              "texto": "Se reinicia la cápsula en $P_0(8, 0)$ y se realiza una prueba en sentido horario girando un ángulo de $-\\dfrac{19\\pi}{6}\\text{ rad}$. ¿Cuántas vueltas completas da, qué ángulo entre $0$ y $2\\pi$ (y en grados) marca su posición final $P_2$, cuáles son sus coordenadas exactas y qué distancia total recorre la cápsula a lo largo de la pista circular?"
            },
            {
              "letra": "c)",
              "texto": "¿Qué distancia exacta separa las posiciones finales $P_1$ y $P_2$? ¿Qué tipo de triángulo forman el centro $O$, $P_1$ y $P_2$?"
            }
          ],
          "instruccion": "Descomposición en vueltas completas (sentido antihorario y horario), coordenadas exactas $P(r\\cos\\theta, r\\sin\\theta)$, longitud de arco y geometría de las posiciones finales:",
          "apartados": [
            {
              "letra": "a)",
              "texto": "<strong>Primera prueba (giro antihorario, ángulo $> 360^\\circ$):</strong><br>• <strong>Ángulo total barrido:</strong> $\\theta_1 = 150^\\circ/\\text{s} \\cdot 11\\text{ s} = 1\\,650^\\circ$.<br>• <strong>División entre $360^\\circ$:</strong> $1\\,650 = 4 \\cdot 360 + 210$. Da <strong>$4$ vueltas completas</strong> y se detiene en $\\boldsymbol{210^\\circ}$ (III cuadrante, ángulo de referencia $30^\\circ$).<br>• <strong>Coordenadas exactas de $P_1$ ($r = 8\\text{ m}$):</strong><br>$x_1 = 8\\cos 210^\\circ = 8 \\cdot \\left(-\\dfrac{\\sqrt{3}}{2}\\right) = -4\\sqrt{3}\\text{ m} \\approx -6{,}93\\text{ m}$; $\\;y_1 = 8\\sin 210^\\circ = 8 \\cdot \\left(-\\dfrac{1}{2}\\right) = -4\\text{ m}$.<br>Posición final: $\\boldsymbol{P_1(-4\\sqrt{3},\\, -4)\\text{ m}}$."
            },
            {
              "letra": "b)",
              "texto": "<strong>Segunda prueba (giro horario, ángulo negativo en radianes):</strong><br>• <strong>Vueltas completas:</strong> Como $2\\pi = \\dfrac{12\\pi}{6}$, descomponemos $-\\dfrac{19\\pi}{6} = -2\\pi - \\dfrac{7\\pi}{6}$. Da <strong>$1$ vuelta completa</strong> en sentido horario y avanza $\\dfrac{7\\pi}{6}\\text{ rad}$ ($210^\\circ$) adicionales en ese mismo sentido.<br>• <strong>Ángulo equivalente en $[0, 2\\pi)$:</strong> sumamos dos vueltas ($4\\pi = \\dfrac{24\\pi}{6}$): $-\\dfrac{19\\pi}{6} + \\dfrac{24\\pi}{6} = \\boldsymbol{\\dfrac{5\\pi}{6}\\text{ rad} = 150^\\circ}$ (II cuadrante, ref. $30^\\circ$).<br>• <strong>Coordenadas exactas de $P_2$:</strong><br>$x_2 = 8\\cos\\dfrac{5\\pi}{6} = 8 \\cdot \\left(-\\dfrac{\\sqrt{3}}{2}\\right) = -4\\sqrt{3}\\text{ m}$; $\\;y_2 = 8\\sin\\dfrac{5\\pi}{6} = 8 \\cdot \\dfrac{1}{2} = 4\\text{ m} \\implies \\boldsymbol{P_2(-4\\sqrt{3},\\, 4)\\text{ m}}$.<br>• <strong>Distancia total recorrida (longitud de arco $s = r \\cdot |\\theta|$):</strong><br>$s = 8 \\cdot \\dfrac{19\\pi}{6} = \\boldsymbol{\\dfrac{76\\pi}{3}\\text{ m}} \\approx \\boldsymbol{79{,}59\\text{ m}}$."
            },
            {
              "letra": "c)",
              "texto": "<strong>Distancia entre $P_1$ y $P_2$ y clasificación del triángulo $OP_1P_2$:</strong><br>Los puntos $P_1(-4\\sqrt{3},\\, -4)$ y $P_2(-4\\sqrt{3},\\, 4)$ comparten la misma abscisa $x = -4\\sqrt{3}$ y tienen ordenadas opuestas (son <strong>simétricos respecto al eje $X$</strong>). Por tanto, su distancia es simplemente vertical:<br>$d(P_1, P_2) = 4 - (-4) = \\boldsymbol{8\\text{ metros}}$.<br>Como los otros dos lados del triángulo son radios de la pista ($OP_1 = OP_2 = 8\\text{ m}$) y $P_1P_2 = 8\\text{ m}$, los tres lados miden lo mismo: $OP_1P_2$ es un <strong>triángulo equilátero</strong> (coherente con que el ángulo central entre $150^\\circ$ y $210^\\circ$ es exactamente $210^\\circ - 150^\\circ = 60^\\circ$).<div style='margin-top:10px;text-align:center;'><svg viewBox='0 0 360 190' style='max-width:360px;width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;'><line x1='35' y1='95' x2='325' y2='95' stroke='#94a3b8' stroke-width='1.3'/><line x1='180' y1='16' x2='180' y2='176' stroke='#94a3b8' stroke-width='1.3'/><circle cx='180' cy='95' r='64' fill='none' stroke='#cbd5e1' stroke-width='2'/><polygon points='180,95 124.6,63 124.6,127' fill='#ecfdf5' stroke='#059669' stroke-width='2'/><line x1='180' y1='95' x2='244' y2='95' stroke='#2563eb' stroke-width='2.2'/><line x1='180' y1='95' x2='124.6' y2='63' stroke='#0f172a' stroke-width='2.2'/><line x1='180' y1='95' x2='124.6' y2='127' stroke='#0f172a' stroke-width='2.2'/><line x1='124.6' y1='63' x2='124.6' y2='127' stroke='#059669' stroke-width='3'/><path d='M 157.5 82 A 26 26 0 0 0 157.5 108' fill='none' stroke='#d97706' stroke-width='2'/><text x='144' y='99' text-anchor='middle' font-size='10.5' font-weight='700' fill='#d97706'>60°</text><circle cx='180' cy='95' r='3' fill='#0f172a'/><circle cx='244' cy='95' r='3.6' fill='#2563eb'/><circle cx='124.6' cy='63' r='3.8' fill='#dc2626'/><circle cx='124.6' cy='127' r='3.8' fill='#7c3aed'/><text x='187' y='90' font-size='10.5' font-weight='700' fill='#0f172a'>O</text><text x='251' y='99' font-size='10.5' font-weight='700' fill='#2563eb'>P₀(8, 0)</text><text x='117' y='56' text-anchor='end' font-size='10' font-weight='700' fill='#dc2626'>P₂(−4√3, 4) · 150°</text><text x='117' y='139' text-anchor='end' font-size='10' font-weight='700' fill='#7c3aed'>P₁(−4√3, −4) · 210°</text><text x='118' y='99' text-anchor='end' font-size='10.5' font-weight='700' fill='#059669'>8 m</text><text x='212' y='88' text-anchor='middle' font-size='10' font-weight='700' fill='#2563eb'>r = 8 m</text><text x='180' y='184' text-anchor='middle' font-size='10.5' font-weight='700' fill='#334155'>Triángulo equilátero OP₁P₂ de lado 8 m</text></svg></div>"
            }
          ],
          "idea_clave": "Un ángulo mayor de $360^\\circ$ o negativo no es un capricho matemático: describe cuántas vueltas y en qué sentido gira un mecanismo. El cociente entero cuenta las vueltas (y el camino recorrido $s = r \\cdot |\\theta|$), mientras que el resto indica el punto exacto $P(r\\cos\\theta, r\\sin\\theta)$ donde se detiene."
        }
      ]
    }
  ],
  "comprueba": [
    {
      "id": "c3_01",
      "bloque": "1. El Círculo Vivo y el Lenguaje del Ángulo",
      "texto": "Comprendo el significado geométrico del radián, sé pasar con soltura entre grados y radianes (con y sin $\\pi$) y aplico la fórmula del arco $s = r \\cdot \\alpha$ en situaciones reales."
    },
    {
      "id": "c3_02",
      "bloque": "1. El Círculo Vivo y el Lenguaje del Ángulo",
      "texto": "Represento cualquier ángulo en la circunferencia goniométrica identificando el seno, coseno y tangente como segmentos con su signo según el cuadrante, y deduzco los valores exactos de $30^\\circ$, $45^\\circ$ y $60^\\circ$."
    },
    {
      "id": "c3_03",
      "bloque": "1. El Círculo Vivo y el Lenguaje del Ángulo",
      "texto": "Calculo todas las razones trigonométricas (directas y recíprocas: $\\sec$, $\\csc$, $\\cot$) a partir de una sola y del cuadrante usando las identidades pitagóricas, sin confundir $\\sin^{-1}$ de la calculadora con $\\csc$."
    },
    {
      "id": "c3_04",
      "bloque": "1. El Círculo Vivo y el Lenguaje del Ángulo",
      "texto": "Reduzco ángulos de cualquier cuadrante, negativos o mayores de $360^\\circ$ al primer cuadrante por pura simetría visual en la circunferencia (suplementarios, opuestos, que difieren en $\\pi$ y complementarios)."
    },
    {
      "id": "c3_05",
      "bloque": "2. Medir lo Inalcanzable: Resolución de Triángulos",
      "texto": "Resuelvo problemas de alturas y distancias inaccesibles mediante triángulos rectángulos y la estrategia de doble observación (triangulación), levantando el croquis geométrico desde el enunciado."
    },
    {
      "id": "c3_06",
      "bloque": "2. Medir lo Inalcanzable: Resolución de Triángulos",
      "texto": "Aplico el Teorema del Seno en triángulos oblicuángulos y sé detectar y discutir el caso ambiguo ($LLA$) comprobando si existen $0$, $1$ o $2$ triángulos posibles."
    },
    {
      "id": "c3_07",
      "bloque": "2. Medir lo Inalcanzable: Resolución de Triángulos",
      "texto": "Aplico el Teorema del Coseno y la fórmula trigonométrica del área ($S = \\frac{1}{2}ab\\sin C$), eligiendo el teorema más directo según los datos disponibles y justificando cada paso."
    },
    {
      "id": "c3_08",
      "bloque": "3. La Fábrica de Fórmulas e Identidades",
      "texto": "Manejo y deduzco las fórmulas de suma y diferencia de ángulos, ángulo doble (incluyendo linealización de $\\sin^2\\alpha$ y $\\cos^2\\alpha$) y ángulo mitad eligiendo el signo correcto según el cuadrante de $\\frac{\\alpha}{2}$."
    },
    {
      "id": "c3_09",
      "bloque": "3. La Fábrica de Fórmulas e Identidades",
      "texto": "Sé simplificar expresiones y demostrar identidades trigonométricas trabajando de forma ordenada desde un miembro hacia el otro sin mezclarlas como si fueran ecuaciones."
    },
    {
      "id": "c3_10",
      "bloque": "4. Ecuaciones y Sistemas Trigonométricos",
      "texto": "Resuelvo ecuaciones trigonométricas elementales y de argumento compuesto cazando todas las soluciones en $[0, 2\\pi)$ sobre la circunferencia goniométrica y escribiendo la solución general ($+2k\\pi$ o $+k\\pi$, $k \\in \\mathbb{Z}$)."
    },
    {
      "id": "c3_11",
      "bloque": "4. Ecuaciones y Sistemas Trigonométricos",
      "texto": "Resuelvo ecuaciones factorizables (sin dividir entre $\\sin x$ o $\\cos x$ perdiendo raíces), cuadráticas y con ángulo doble/mitad, comprobando obligatoriamente las soluciones extrañas al elevar al cuadrado."
    },
    {
      "id": "c3_12",
      "bloque": "4. Ecuaciones y Sistemas Trigonométricos",
      "texto": "Resuelvo sistemas trigonométricos sencillos de dos incógnitas e interpreto soluciones trigonométricas en problemas reales de fenómenos periódicos."
    }
  ]
};
