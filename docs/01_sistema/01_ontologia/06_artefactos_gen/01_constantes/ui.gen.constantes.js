/**
 * @file ui.gen.constantes.js
 * @path docs/01_sistema/01_ontologia/06_artefactos_gen/01_constantes/ui.gen.constantes.js
 * @module @bss/foundation/ontologia/06_artefactos_gen/01_constantes/ui
 * @project BARJA SOFTWARE STUDIO™ — BSS-Foundation
 * @category Ontología SSOT / Constantes AOT / UI & Tokens DTCG
 * @author Barja Software Studio / DesarrolladorDB
 * @version v.2.0.0
 * @date 2026-11-11
 * @description Constantes ontológicas compiladas de tokens DTCG y portales documentales (Autogenerado)
 */

export * from '../../03_ui/index.js';

import { C_CATALOGO_PORTALES_FOUNDATION } from '../../03_ui/index.js';

export const C_PORTALES_LISTA = Object.freeze(Object.values(C_CATALOGO_PORTALES_FOUNDATION));
export const C_PORTALES_CLAVES = Object.freeze(Object.keys(C_CATALOGO_PORTALES_FOUNDATION));

/**
 * Busca un portal documental SSOT en O(1) por su identificador.
 * @param {string} id
 * @returns {any}
 */
export function f_buscar_portal(id) {
  // @ts-ignore
  return C_CATALOGO_PORTALES_FOUNDATION[id] || null;
}

export const C_BSS_DTCG_TOKENS = Object.freeze({
  "$schema": "https://design-tokens.github.io/community-group/format/",
  "title": "Barja Software Studio Design Tokens",
  "description": "Tokens de diseño oficiales de Barja Software Studio bajo especificación W3C Design Tokens Community Group (DTCG) y gobernanza áurea pura (Phi).",
  "$name": "Barja Software Studio Design Tokens",
  "$version": "3.1.0",
  "$description": "Tokens de diseño oficiales de Barja Software Studio bajo especificación W3C Design Tokens Community Group (DTCG) y gobernanza áurea pura (Phi).",
  "color": {
    "$type": "color",
    "brand": {
      "green-terminal": {
        "$value": "#00d26a",
        "$description": "Verde terminal de compilación segura y elementos interactivos primarios (Digital RGB / Dark Canvas)."
      },
      "green-print": {
        "$value": "#008744",
        "$description": "Verde imprenta corporativo de alto contraste para soportes físicos y modo claro (PMS 355 C / Light Canvas)."
      },
      "red-prompt": {
        "$value": "#ff2a2a",
        "$description": "Rojo vibrante del disparador de comandos (Prompt >) y cursor de ejecución activa."
      },
      "canvas-dark": {
        "$value": "#121517",
        "$description": "Fondo antracita profundo para interfaces de consola y modo oscuro por defecto."
      },
      "canvas-light": {
        "$value": "#f8f9fa",
        "$description": "Fondo neutro claro para documentación administrativa y modo claro (WCAG AAA)."
      },
      "text-dark": {
        "$value": "#111315",
        "$description": "Texto primario en modo claro de máxima legibilidad."
      },
      "text-light": {
        "$value": "#ffffff",
        "$description": "Texto primario en modo oscuro y blanco puro institucional."
      }
    }
  },
  "geometry": {
    "$type": "number",
    "constants": {
      "phi": {
        "$value": 1.6180339887,
        "$description": "Constante áurea fundamental (Phi)."
      },
      "phi-sqrt": {
        "$value": 1.2720196495,
        "$description": "Raíz cuadrada de la constante áurea (sqrt(Phi))."
      }
    },
    "parametric": {
      "aspect-ratio": {
        "$value": 1.6180339887,
        "$description": "Relación de aspecto del isotipo W = H * Phi."
      },
      "corner-radius-factor": {
        "$value": 0.145898,
        "$description": "Factor de radio de curvatura R = H / (Phi^4)."
      },
      "stroke-width-factor": {
        "$value": 0.055728,
        "$description": "Factor de grosor de trazo S = H / (Phi^6)."
      },
      "vertical-padding-factor": {
        "$value": 0.236068,
        "$description": "Factor de padding vertical Py = H / (Phi^3)."
      },
      "horizontal-padding-factor": {
        "$value": 0.381966,
        "$description": "Factor de padding horizontal Px = H / (Phi^2)."
      }
    }
  },
  "typography": {
    "font-family": {
      "$type": "fontFamily",
      "mono": {
        "$value": [
          "JetBrains Mono",
          "SF Mono",
          "Fira Code",
          "monospace"
        ],
        "$description": "Tipografía técnica principal para isotipos, consolas, prompts y bloques de código."
      },
      "sans": {
        "$value": [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ],
        "$description": "Tipografía institucional para identidades nominales, documentación y lectura técnica continua."
      },
      "serif": {
        "$value": [
          "Georgia",
          "Times New Roman",
          "Times",
          "serif"
        ],
        "$description": "Tipografía formal para notas editoriales, citas de manifiesto y cláusulas solemnes."
      }
    },
    "roles": {
      "$type": "typography",
      "display": {
        "$value": {
          "fontFamily": [
            "JetBrains Mono",
            "monospace"
          ],
          "fontWeight": 800,
          "letterSpacing": "-0.03em",
          "lineHeight": 1.15
        },
        "$description": "Rol para titulares H1/H2, lockups de marca e isotipos."
      },
      "body": {
        "$value": {
          "fontFamily": [
            "Inter",
            "sans-serif"
          ],
          "fontWeight": 400,
          "letterSpacing": "0",
          "lineHeight": 1.55
        },
        "$description": "Rol para párrafos y lectura narrativa continua."
      },
      "code": {
        "$value": {
          "fontFamily": [
            "JetBrains Mono",
            "monospace"
          ],
          "fontWeight": 400,
          "letterSpacing": "0",
          "lineHeight": 1.45
        },
        "$description": "Rol para hashes SHA-256, huellas PGP y comandos de consola con números tabulares."
      },
      "compliance": {
        "$value": {
          "fontFamily": [
            "Inter",
            "sans-serif"
          ],
          "fontWeight": 400,
          "fontSize": "11px",
          "lineHeight": 1.35
        },
        "$description": "Rol para notas legales, cláusulas DORA / LEC 335.2 y microcopy pericial."
      },
      "editorial": {
        "$value": {
          "fontFamily": [
            "Georgia",
            "serif"
          ],
          "fontWeight": 400,
          "lineHeight": 1.6
        },
        "$description": "Rol para citas de manifiesto fundacional y principios éticos."
      }
    },
    "type-scale": {
      "$type": "dimension",
      "display-2xl": {
        "$value": "32px",
        "$description": "Titulares magnos de portal y portadas."
      },
      "display-xl": {
        "$value": "24px",
        "$description": "Encabezados principales de módulo H1."
      },
      "display-lg": {
        "$value": "20px",
        "$description": "Subtítulos y cabeceras de tarjeta H2."
      },
      "display-sm": {
        "$value": "16px",
        "$description": "Nombre personal y titular en firma de correo."
      },
      "body-md": {
        "$value": "13.5px",
        "$description": "Nombre de empresa y subtítulos destacados."
      },
      "body-sm": {
        "$value": "12px",
        "$description": "Cargos, especialidades, enlaces web y teléfonos."
      },
      "code-sm": {
        "$value": "11px",
        "$description": "Hashes criptográficos, huellas PGP y datos técnicos."
      },
      "caption-xs": {
        "$value": "10px",
        "$description": "Avisos legales, cláusulas DORA / RGPD y microcopy."
      }
    },
    "font-weight": {
      "$type": "fontWeight",
      "regular": {
        "$value": 400
      },
      "medium": {
        "$value": 500
      },
      "bold": {
        "$value": 700
      },
      "black": {
        "$value": 900
      }
    }
  },
  "motion": {
    "duration": {
      "$type": "duration",
      "prompt-blink": {
        "$value": "1000ms",
        "$description": "Ciclo de parpadeo del cursor de terminal (500ms visible / 500ms invisible)."
      },
      "fast": {
        "$value": "150ms",
        "$description": "Transición reactiva para hover y microinteracciones de estado."
      },
      "standard": {
        "$value": "300ms",
        "$description": "Despliegues de paneles laterales (drawers) y transiciones de pantalla."
      }
    },
    "easing": {
      "$type": "cubicBezier",
      "terminal": {
        "$value": [
          0.16,
          1,
          0.3,
          1
        ],
        "$description": "Curva de aceleración mecánica tipo desaceleración rápida para emulación de terminal."
      }
    }
  },
  "governance": {
    "clearspace": {
      "unit-x": {
        "$type": "dimension",
        "$value": "1X",
        "$description": "Unidad de área de aislamiento modular X equivalente a la altura del cursor _ o altura de letra B."
      },
      "factor": {
        "$type": "number",
        "$value": 1,
        "$description": "Perímetro mínimo de aislamiento: 1.0X a los cuatro lados del isotipo o lockup."
      }
    },
    "reproduction-minimums": {
      "$type": "dimension",
      "digital-isotipo-px": {
        "$value": "32x20px",
        "$description": "Tamaño mínimo para isotipo en pantallas digitales para preservar legibilidad de >_BSS."
      },
      "digital-favicon-px": {
        "$value": "16x16px",
        "$description": "Tamaño de favicon ultrapequeño con versión simplificada del squircle con cursor."
      },
      "print-isotipo-mm": {
        "$value": "12mm",
        "$description": "Ancho mínimo para reproducción del isotipo en impresión offset o digital."
      },
      "print-lockup-mm": {
        "$value": "25mm",
        "$description": "Ancho mínimo para reproducción de lockups horizontales completos en soporte físico."
      }
    }
  }
});

export const C_TOKENS_DTCG = C_BSS_DTCG_TOKENS;

export const C_BSS_FLAT_TOKENS = Object.freeze([
  {
    "path": "color-brand-green-terminal",
    "value": "#00d26a",
    "type": "color",
    "description": "Verde terminal de compilación segura y elementos interactivos primarios (Digital RGB / Dark Canvas)."
  },
  {
    "path": "color-brand-green-print",
    "value": "#008744",
    "type": "color",
    "description": "Verde imprenta corporativo de alto contraste para soportes físicos y modo claro (PMS 355 C / Light Canvas)."
  },
  {
    "path": "color-brand-red-prompt",
    "value": "#ff2a2a",
    "type": "color",
    "description": "Rojo vibrante del disparador de comandos (Prompt >) y cursor de ejecución activa."
  },
  {
    "path": "color-brand-canvas-dark",
    "value": "#121517",
    "type": "color",
    "description": "Fondo antracita profundo para interfaces de consola y modo oscuro por defecto."
  },
  {
    "path": "color-brand-canvas-light",
    "value": "#f8f9fa",
    "type": "color",
    "description": "Fondo neutro claro para documentación administrativa y modo claro (WCAG AAA)."
  },
  {
    "path": "color-brand-text-dark",
    "value": "#111315",
    "type": "color",
    "description": "Texto primario en modo claro de máxima legibilidad."
  },
  {
    "path": "color-brand-text-light",
    "value": "#ffffff",
    "type": "color",
    "description": "Texto primario en modo oscuro y blanco puro institucional."
  },
  {
    "path": "geometry-constants-phi",
    "value": 1.6180339887,
    "type": "number",
    "description": "Constante áurea fundamental (Phi)."
  },
  {
    "path": "geometry-constants-phi-sqrt",
    "value": 1.2720196495,
    "type": "number",
    "description": "Raíz cuadrada de la constante áurea (sqrt(Phi))."
  },
  {
    "path": "geometry-parametric-aspect-ratio",
    "value": 1.6180339887,
    "type": "number",
    "description": "Relación de aspecto del isotipo W = H * Phi."
  },
  {
    "path": "geometry-parametric-corner-radius-factor",
    "value": 0.145898,
    "type": "number",
    "description": "Factor de radio de curvatura R = H / (Phi^4)."
  },
  {
    "path": "geometry-parametric-stroke-width-factor",
    "value": 0.055728,
    "type": "number",
    "description": "Factor de grosor de trazo S = H / (Phi^6)."
  },
  {
    "path": "geometry-parametric-vertical-padding-factor",
    "value": 0.236068,
    "type": "number",
    "description": "Factor de padding vertical Py = H / (Phi^3)."
  },
  {
    "path": "geometry-parametric-horizontal-padding-factor",
    "value": 0.381966,
    "type": "number",
    "description": "Factor de padding horizontal Px = H / (Phi^2)."
  },
  {
    "path": "typography-font-family-mono",
    "value": [
      "JetBrains Mono",
      "SF Mono",
      "Fira Code",
      "monospace"
    ],
    "type": "fontFamily",
    "description": "Tipografía técnica principal para isotipos, consolas, prompts y bloques de código."
  },
  {
    "path": "typography-font-family-sans",
    "value": [
      "Inter",
      "-apple-system",
      "BlinkMacSystemFont",
      "Segoe UI",
      "sans-serif"
    ],
    "type": "fontFamily",
    "description": "Tipografía institucional para identidades nominales, documentación y lectura técnica continua."
  },
  {
    "path": "typography-font-family-serif",
    "value": [
      "Georgia",
      "Times New Roman",
      "Times",
      "serif"
    ],
    "type": "fontFamily",
    "description": "Tipografía formal para notas editoriales, citas de manifiesto y cláusulas solemnes."
  },
  {
    "path": "typography-roles-display",
    "value": {
      "fontFamily": [
        "JetBrains Mono",
        "monospace"
      ],
      "fontWeight": 800,
      "letterSpacing": "-0.03em",
      "lineHeight": 1.15
    },
    "type": "typography",
    "description": "Rol para titulares H1/H2, lockups de marca e isotipos."
  },
  {
    "path": "typography-roles-body",
    "value": {
      "fontFamily": [
        "Inter",
        "sans-serif"
      ],
      "fontWeight": 400,
      "letterSpacing": "0",
      "lineHeight": 1.55
    },
    "type": "typography",
    "description": "Rol para párrafos y lectura narrativa continua."
  },
  {
    "path": "typography-roles-code",
    "value": {
      "fontFamily": [
        "JetBrains Mono",
        "monospace"
      ],
      "fontWeight": 400,
      "letterSpacing": "0",
      "lineHeight": 1.45
    },
    "type": "typography",
    "description": "Rol para hashes SHA-256, huellas PGP y comandos de consola con números tabulares."
  },
  {
    "path": "typography-roles-compliance",
    "value": {
      "fontFamily": [
        "Inter",
        "sans-serif"
      ],
      "fontWeight": 400,
      "fontSize": "11px",
      "lineHeight": 1.35
    },
    "type": "typography",
    "description": "Rol para notas legales, cláusulas DORA / LEC 335.2 y microcopy pericial."
  },
  {
    "path": "typography-roles-editorial",
    "value": {
      "fontFamily": [
        "Georgia",
        "serif"
      ],
      "fontWeight": 400,
      "lineHeight": 1.6
    },
    "type": "typography",
    "description": "Rol para citas de manifiesto fundacional y principios éticos."
  },
  {
    "path": "typography-type-scale-display-2xl",
    "value": "32px",
    "type": "dimension",
    "description": "Titulares magnos de portal y portadas."
  },
  {
    "path": "typography-type-scale-display-xl",
    "value": "24px",
    "type": "dimension",
    "description": "Encabezados principales de módulo H1."
  },
  {
    "path": "typography-type-scale-display-lg",
    "value": "20px",
    "type": "dimension",
    "description": "Subtítulos y cabeceras de tarjeta H2."
  },
  {
    "path": "typography-type-scale-display-sm",
    "value": "16px",
    "type": "dimension",
    "description": "Nombre personal y titular en firma de correo."
  },
  {
    "path": "typography-type-scale-body-md",
    "value": "13.5px",
    "type": "dimension",
    "description": "Nombre de empresa y subtítulos destacados."
  },
  {
    "path": "typography-type-scale-body-sm",
    "value": "12px",
    "type": "dimension",
    "description": "Cargos, especialidades, enlaces web y teléfonos."
  },
  {
    "path": "typography-type-scale-code-sm",
    "value": "11px",
    "type": "dimension",
    "description": "Hashes criptográficos, huellas PGP y datos técnicos."
  },
  {
    "path": "typography-type-scale-caption-xs",
    "value": "10px",
    "type": "dimension",
    "description": "Avisos legales, cláusulas DORA / RGPD y microcopy."
  },
  {
    "path": "typography-font-weight-regular",
    "value": 400,
    "type": "fontWeight",
    "description": ""
  },
  {
    "path": "typography-font-weight-medium",
    "value": 500,
    "type": "fontWeight",
    "description": ""
  },
  {
    "path": "typography-font-weight-bold",
    "value": 700,
    "type": "fontWeight",
    "description": ""
  },
  {
    "path": "typography-font-weight-black",
    "value": 900,
    "type": "fontWeight",
    "description": ""
  },
  {
    "path": "motion-duration-prompt-blink",
    "value": "1000ms",
    "type": "duration",
    "description": "Ciclo de parpadeo del cursor de terminal (500ms visible / 500ms invisible)."
  },
  {
    "path": "motion-duration-fast",
    "value": "150ms",
    "type": "duration",
    "description": "Transición reactiva para hover y microinteracciones de estado."
  },
  {
    "path": "motion-duration-standard",
    "value": "300ms",
    "type": "duration",
    "description": "Despliegues de paneles laterales (drawers) y transiciones de pantalla."
  },
  {
    "path": "motion-easing-terminal",
    "value": [
      0.16,
      1,
      0.3,
      1
    ],
    "type": "cubicBezier",
    "description": "Curva de aceleración mecánica tipo desaceleración rápida para emulación de terminal."
  },
  {
    "path": "governance-clearspace-unit-x",
    "value": "1X",
    "type": "dimension",
    "description": "Unidad de área de aislamiento modular X equivalente a la altura del cursor _ o altura de letra B."
  },
  {
    "path": "governance-clearspace-factor",
    "value": 1,
    "type": "number",
    "description": "Perímetro mínimo de aislamiento: 1.0X a los cuatro lados del isotipo o lockup."
  },
  {
    "path": "governance-reproduction-minimums-digital-isotipo-px",
    "value": "32x20px",
    "type": "dimension",
    "description": "Tamaño mínimo para isotipo en pantallas digitales para preservar legibilidad de >_BSS."
  },
  {
    "path": "governance-reproduction-minimums-digital-favicon-px",
    "value": "16x16px",
    "type": "dimension",
    "description": "Tamaño de favicon ultrapequeño con versión simplificada del squircle con cursor."
  },
  {
    "path": "governance-reproduction-minimums-print-isotipo-mm",
    "value": "12mm",
    "type": "dimension",
    "description": "Ancho mínimo para reproducción del isotipo en impresión offset o digital."
  },
  {
    "path": "governance-reproduction-minimums-print-lockup-mm",
    "value": "25mm",
    "type": "dimension",
    "description": "Ancho mínimo para reproducción de lockups horizontales completos en soporte físico."
  }
]);

export default C_BSS_DTCG_TOKENS;
