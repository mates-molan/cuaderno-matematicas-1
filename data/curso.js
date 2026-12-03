// =========================================================================
// CONFIGURACIÓN Y ESTADO GLOBAL DEL CURSO: MATEMÁTICAS I
// =========================================================================
window.CURSO_CONFIG = {
  "nombre": "Matemáticas I",
  "nivel": "1.º de Bachillerato de Ciencias y Tecnología",
  "centro": "IES Ricardo Ortega",
  "ano_academico": "2026-2027",
  "tema_actual_id": 3,
  "tarea_classroom_activa": {
    "existe": false,
    "tema_id": 2,
    "tarea_id": "Tarea-04",
    "titulo": "Tarea 4: Números Complejos (Problemas 13 al 16 de la Hoja)",
    "fecha_limite": "Lunes 16 de Noviembre de 2026 (20:00 h)",
    "estado": "cerrada",
    "pdf_tarea": "pdf/Ficha_Problemas_Tema2_Ecuaciones_Complejos_Sistemas_1Bach.pdf",
    "pdf_solucionario": null,
    "aviso": "Plazo de entrega finalizado el Lunes 16 de Noviembre a las 20:00 h."
  },
  "control_test_activo": {
    "existe": false,
    "tema_id": 1,
    "test_id": "Examen-01",
    "titulo": "Examen Tema 1: Herramientas del Álgebra",
    "fecha": "Lunes 26 de Octubre de 2026",
    "estado": "solucionario_disponible",
    "pdf_examen": "pdf/Examen_Tema1_Herramientas_del_Algebra_1Bach.pdf",
    "pdf_solucionario": "pdf/Examen_Tema1_Herramientas_del_Algebra_1Bach_Solucionario.pdf",
    "aviso": "Examen del Tema 1 finalizado. Consulta el enunciado y el solucionario resuelto en la pestaña del Tema 1."
  },
  "ultima_clase": {
    "fecha": "Lunes 30 de Noviembre, Martes 1, Jueves 3 y Viernes 4 de Diciembre de 2026",
    "tema_id": 3,
    "tema_titulo": "Tema 3: Trigonometría Plana y Resolución de Triángulos",
    "titulo_sesion": "Sesiones 1, 2, 3 y 4: El Círculo Vivo y Primeras Distancias — Radián, Razones Trigonométricas y Triángulos Rectángulos",
    "referencia_apuntes": "Bloque 1 (Págs. 1 – 6) y Bloque 2.1: Triángulos rectángulos aplicados y doble observación (Págs. 9 – 11 de Apuntes Tema 3)",
    "mision_semanal": "Pasar a limpio en tu libreta la circunferencia goniométrica a color (coseno en azul, seno en rojo) y los 7 ejercicios de estas sesiones, dibujando siempre el croquis antes de calcular.",
    "trabajo_semanal_pendiente": "Completar en tu libreta los 7 ejercicios de las Sesiones 1, 2, 3 y 4 del Tema 3 (radianes, ángulos notables, razones por cuadrante, problema de la grúa y los tres problemas de distancias con triángulos rectángulos).",
    "ejercicios_vistos": [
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
  "temas": [
    {
      "id": 1,
      "codigo": "T01",
      "numero": 1,
      "titulo": "Herramientas del Álgebra",
      "evaluacion": "1.ª Evaluación",
      "estado": "completado",
      "sesiones_impartidas": 20,
      "descripcion": "Conjuntos numéricos ($\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{I}, \\mathbb{R}$), operaciones con intervalos en la recta real, valor absoluto, potencias, radicales, logaritmos, polinomios, factorización con Ruffini, fracciones algebraicas y Binomio de Newton.",
      "apuntes_pdf": "pdf/Apuntes_Tema1_Herramientas_del_Algebra_1Bach.pdf",
      "ejercicios_pdf": "pdf/Ficha_Tema1_Herramientas_del_Algebra_1Bach.pdf",
      "repaso_pdf": "pdf/Ficha_Repaso_Examen_Tema1_Herramientas_del_Algebra_1Bach.pdf",
      "repaso_solucionario_pdf": "pdf/Ficha_Repaso_Examen_Tema1_Herramientas_del_Algebra_1Bach_Solucionario.pdf",
      "apuntes_listos": true,
      "ejercicios_listos": true,
      "total_ejercicios_libreta": 15,
      "total_tareas_classroom": 2,
      "total_controles_test": 2
    },
    {
      "id": 2,
      "codigo": "T02",
      "numero": 2,
      "titulo": "Ecuaciones, Números Complejos y Sistemas",
      "evaluacion": "1.ª Evaluación",
      "estado": "completado",
      "sesiones_impartidas": 16,
      "descripcion": "Ecuaciones polinómicas y racionales, ecuaciones con radicales, exponenciales y logarítmicas, números complejos (forma binómica, operaciones y plano complejo), sistemas de ecuaciones algebraicos y geométricos, y Método de Gauss con matrices.",
      "apuntes_pdf": "pdf/Apuntes_Tema2_Ecuaciones_Complejos_Sistemas_1Bach.pdf",
      "ejercicios_pdf": "pdf/Ficha_Problemas_Tema2_Ecuaciones_Complejos_Sistemas_1Bach.pdf",
      "repaso_pdf": "pdf/Ficha_Repaso_Examen_Tema2_Ecuaciones_Sistemas_Gauss_1Bach.pdf",
      "repaso_solucionario_pdf": "pdf/Ficha_Repaso_Examen_Tema2_Ecuaciones_Sistemas_Gauss_1Bach_Solucionario.pdf",
      "apuntes_listos": true,
      "ejercicios_listos": true,
      "total_ejercicios_libreta": 0,
      "total_tareas_classroom": 2,
      "total_controles_test": 0
    },
    {
      "id": 3,
      "codigo": "T03",
      "numero": 3,
      "titulo": "Trigonometría Plana y Resolución de Triángulos",
      "evaluacion": "1.ª Evaluación",
      "estado": "en_curso",
      "sesiones_impartidas": 4,
      "descripcion": "El radián y longitud de arco, razones trigonométricas y recíprocas, circunferencia goniométrica, identidades pitagóricas, simetrías visuales, resolución de triángulos (doble observación, Teorema del Seno con caso ambiguo y Teorema del Coseno), fórmulas de suma, ángulo doble y mitad, identidades, ecuaciones y sistemas trigonométricos.",
      "apuntes_pdf": "pdf/Apuntes_Tema3_Trigonometria_1Bach.pdf?v=20261203_2254",
      "ejercicios_pdf": "pdf/Ficha_Problemas_Tema3_Trigonometria_1Bach.pdf?v=20261203_2254",
      "repaso_pdf": null,
      "repaso_solucionario_pdf": null,
      "apuntes_listos": true,
      "ejercicios_listos": true,
      "total_ejercicios_libreta": 0,
      "total_tareas_classroom": 0,
      "total_controles_test": 0
    }
  ]
};
