// =========================================================================
// CONFIGURACIÓN Y ESTADO GLOBAL DEL CURSO: MATEMÁTICAS I
// =========================================================================
window.CURSO_CONFIG = {
  "nombre": "Matemáticas I",
  "nivel": "1.º de Bachillerato de Ciencias y Tecnología",
  "centro": "IES Ricardo Ortega",
  "ano_academico": "2026-2027",
  "evaluacion_actual_id": 2,
  "tema_actual_id": 3,
  "evaluaciones": [
    {
      "id": 1,
      "nombre": "1.ª Evaluación",
      "estado": "completada",
      "etiqueta": "Evaluación cerrada",
      "subtitulo": "Álgebra, ecuaciones, números complejos y sistemas"
    },
    {
      "id": 2,
      "nombre": "2.ª Evaluación",
      "estado": "en_curso",
      "etiqueta": "En curso",
      "subtitulo": "Trigonometría, geometría analítica y funciones"
    }
  ],
  "tarea_classroom_activa": {
    "existe": true,
    "tema_id": 3,
    "tarea_id": "Tarea-05",
    "titulo": "Tarea de Navidad: Razones trigonométricas, distancias y arcos",
    "fecha_limite": "Miércoles 6 de Enero de 2027 (20:00 h)",
    "estado": "activa",
    "pdf_tarea": "pdf/Tarea_Navidad_Tema3_Trigonometria_1Bach.pdf",
    "pdf_solucionario": null,
    "aviso": "Tarea de Navidad del Tema 3 (14 ejercicios) — Entrega en Google Classroom antes del miércoles 6 de enero a las 20:00 h."
  },
  "control_test_activo": {
    "existe": false,
    "tema_id": 2,
    "test_id": "Recup-02-B",
    "titulo": "Recuperación y Subida de Nota Tema 2 (Pruebas A y B)",
    "fecha": "15 y 16 de Diciembre de 2026",
    "estado": "solucionario_disponible",
    "pdf_examen": "pdf/Examen_Recuperacion_Tema2_PruebaA_1Bach.pdf",
    "pdf_solucionario": "pdf/Solucionario_Recuperacion_Tema2_PruebaA_1Bach.pdf",
    "aviso": "1.ª Evaluación cerrada. Enunciados y solucionarios completos disponibles en el Temario (1.ª Evaluación)."
  },
  "ultima_clase": {
    "fecha": "Jueves 10, Viernes 11 y Jueves 17 de Diciembre de 2026",
    "tema_id": 3,
    "evaluacion": "2.ª Evaluación",
    "tema_titulo": "Tema 3: Trigonometría Plana y Resolución de Triángulos",
    "titulo_sesion": "Sesiones 5, 6 y 7: Reducción al Primer Cuadrante, Ángulos Mayores de 360° y Arranque de la Tarea de Navidad",
    "referencia_apuntes": "Bloque 1.3: Simetrías visuales, complementarios y ángulos > 360° (Págs. 5 – 7) y Problema 1.4 (Págs. 7 – 9 de Apuntes Tema 3)",
    "mision_semanal": "Terminar los 4 ejercicios de reducción al primer cuadrante y arrancar en clase la Tarea de Navidad del Tema 3 (entrega en Classroom hasta el miércoles 6 de enero a las 20:00 h).",
    "trabajo_semanal_pendiente": "Completar en tu libreta los 4 ejercicios de las Sesiones 5, 6 y 7 y empezar la Tarea de Navidad (14 ejercicios en 3 bloques con soluciones breves de autocomprobación al final del PDF).",
    "accion_mision": "tarea",
    "ejercicios_vistos": [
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
  },
  "temas": [
    {
      "id": 1,
      "codigo": "T01",
      "numero": 1,
      "titulo": "Herramientas del Álgebra",
      "evaluacion_id": 1,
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
      "total_controles_test": 4
    },
    {
      "id": 2,
      "codigo": "T02",
      "numero": 2,
      "titulo": "Ecuaciones, Números Complejos y Sistemas",
      "evaluacion_id": 1,
      "evaluacion": "1.ª Evaluación",
      "estado": "completado",
      "sesiones_impartidas": 16,
      "descripcion": "Ecuaciones polinómicas y racionales, ecuaciones con radicales, exponenciales y logarítmicas, números complejos (forma binómica, operaciones y plano complejo), sistemas de ecuaciones algebraicos y geométricos, y Método de Gauss con matrices.",
      "apuntes_pdf": "pdf/Apuntes_Tema2_Ecuaciones_Complejos_Sistemas_1Bach.pdf",
      "ejercicios_pdf": "pdf/Ficha_Problemas_Tema2_Ecuaciones_Complejos_Sistemas_1Bach.pdf",
      "ejercicios_solucionario_pdf": "pdf/Ficha_Problemas_Tema2_Ecuaciones_Complejos_Sistemas_1Bach_Solucionario.pdf",
      "guia_apoyo_pdf": "pdf/Guia_Visual_Geometria_Areas_Volumenes_1Bach.pdf",
      "guia_apoyo_titulo": "Guía Visual de Geometría",
      "repaso_pdf": "pdf/Ficha_Repaso_Examen_Tema2_Ecuaciones_Sistemas_Gauss_1Bach.pdf",
      "repaso_solucionario_pdf": "pdf/Ficha_Repaso_Examen_Tema2_Ecuaciones_Sistemas_Gauss_1Bach_Solucionario.pdf",
      "apuntes_listos": true,
      "ejercicios_listos": true,
      "total_ejercicios_libreta": 0,
      "total_tareas_classroom": 2,
      "total_controles_test": 4
    },
    {
      "id": 3,
      "codigo": "T03",
      "numero": 3,
      "titulo": "Trigonometría Plana y Resolución de Triángulos",
      "evaluacion_id": 2,
      "evaluacion": "2.ª Evaluación",
      "estado": "en_curso",
      "sesiones_impartidas": 7,
      "descripcion": "El radián y longitud de arco, razones trigonométricas y recíprocas, circunferencia goniométrica, identidades pitagóricas, simetrías visuales, resolución de triángulos (doble observación, Teorema del Seno con caso ambiguo y Teorema del Coseno), fórmulas de suma, ángulo doble y mitad, identidades, ecuaciones y sistemas trigonométricos.",
      "apuntes_pdf": "pdf/Apuntes_Tema3_Trigonometria_1Bach.pdf?v=20261203_2254",
      "ejercicios_pdf": "pdf/Ficha_Problemas_Tema3_Trigonometria_1Bach.pdf?v=20261203_2254",
      "repaso_pdf": null,
      "repaso_solucionario_pdf": null,
      "apuntes_listos": true,
      "ejercicios_listos": true,
      "total_ejercicios_libreta": 0,
      "total_tareas_classroom": 1,
      "total_controles_test": 0
    }
  ]
};
