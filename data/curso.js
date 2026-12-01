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
    "fecha": "Lunes 30 de Noviembre y Martes 1 de Diciembre de 2026",
    "tema_id": 3,
    "tema_titulo": "Tema 3: Trigonometría Plana y Resolución de Triángulos",
    "titulo_sesion": "Sesiones 1 y 2: El Círculo Vivo — El Radián, la Circunferencia Goniométrica y las Identidades Pitagóricas",
    "referencia_apuntes": "Bloque 1: El círculo vivo y el lenguaje del ángulo (Apuntes disponibles próximamente)",
    "mision_semanal": "Pasar a limpio en tu libreta el esquema del radián, la circunferencia goniométrica a color (coseno en azul, seno en rojo) y los 4 ejercicios de estas sesiones.",
    "trabajo_semanal_pendiente": "Completar en tu libreta los 4 ejercicios de las Sesiones 1 y 2 del Tema 3 (radianes, ángulos notables, razones por cuadrante y problema de la grúa).",
    "ejercicios_vistos": [
      {
        "numero": 1,
        "titulo": "Ejercicio 1: Del grado al radián y el movimiento circular",
        "referencia": "Bloque 1: El radián y la longitud de arco",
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
        "referencia": "Bloque 1: Razones exactas de $30^\\circ$, $45^\\circ$ y $60^\\circ$",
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
        "referencia": "Bloque 1: Circunferencia goniométrica, recíprocas e identidades pitagóricas",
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
        "referencia": "Bloque 1: Aplicación integrada (identidad fundamental, proyección y arco)",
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
      "sesiones_impartidas": 2,
      "descripcion": "El radián y longitud de arco, razones trigonométricas y recíprocas, circunferencia goniométrica, identidades pitagóricas, simetrías visuales, resolución de triángulos (doble observación, Teorema del Seno con caso ambiguo y Teorema del Coseno), fórmulas de suma, ángulo doble y mitad, identidades, ecuaciones y sistemas trigonométricos.",
      "apuntes_pdf": null,
      "ejercicios_pdf": null,
      "repaso_pdf": null,
      "repaso_solucionario_pdf": null,
      "apuntes_listos": false,
      "ejercicios_listos": false,
      "total_ejercicios_libreta": 0,
      "total_tareas_classroom": 0,
      "total_controles_test": 0
    }
  ]
};
