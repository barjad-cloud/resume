/**
 * @file i18n.gen.js
 * @path assets/js/i18n.gen.js
 * @project DBC - Resume
 * @category i18n / Localization & CV SSOT
 * @author barjad
 * @version v1.0.1
 * @date 2026-12-07
 * @description Diccionario UI genérico (data/ui.toml) y árbol SSOT normalizado (data/cv.jsonc) para proyección 2D en cliente.
 */

// ==============================================================================
// AUTOGENERADO POR DBC-BUILDER (scripts/build.py) — NO EDITAR MANUALMENTE
// Fuentes de verdad: data/cv.jsonc y data/ui.toml
// ==============================================================================

(function initResumeI18n(globalScope) {
  'use strict';

  const DEFAULT_LANG = "es";
  const DEFAULT_VARIANT = "implantacion";

  const APP_META = {
    "version": "v1.0.1",
    "date": "2026-12-07",
    "fechaActualizacion": "2026-12"
};

  const SECCIONES_INDICE = [
    {
        "id": "profile",
        "etiquetaEn": "Summary",
        "etiquetaEs": "Resumen",
        "orden": 1
    },
    {
        "id": "highlights",
        "etiquetaEn": "Key Highlights",
        "etiquetaEs": "Logros Clave",
        "orden": 2
    },
    {
        "id": "experience",
        "etiquetaEn": "Experience",
        "etiquetaEs": "Experiencia",
        "orden": 3
    },
    {
        "id": "stack",
        "etiquetaEn": "Competencies",
        "etiquetaEs": "Competencias",
        "orden": 4
    },
    {
        "id": "projects",
        "etiquetaEn": "Projects",
        "etiquetaEs": "Proyectos",
        "orden": 5
    },
    {
        "id": "education",
        "etiquetaEn": "Education",
        "etiquetaEs": "Formación",
        "orden": 6
    },
    {
        "id": "languages",
        "etiquetaEn": "Languages",
        "etiquetaEs": "Idiomas",
        "orden": 7
    }
];

  const CONFIG_CONTACTO = {
    "nombreCompleto": "Daniel Barja Centeno",
    "nombreVcard": "Barja Centeno;Daniel;;;",
    "tituloEn": "Functional Analyst & Software Implementation Consultant",
    "tituloEs": "Analista Funcional y Consultor de Implantación de Software",
    "ciudad": "A Coruña",
    "region": "Galicia",
    "paisCodigo": "ES",
    "telefonoPartes": [
        "+34",
        "601",
        "732",
        "537"
    ],
    "emailPartes": [
        "barjad",
        "gmail.com"
    ],
    "linkedinUrl": "https://www.linkedin.com/in/daniel-b-351320157/",
    "githubUrl": "https://github.com/barjad-cloud",
    "webUrl": "https://barjad-cloud.github.io/resume/",
    "ubicacionEn": "A Coruña, Galicia, Spain",
    "ubicacionEs": "A Coruña, Galicia, España",
    "disponibilidadEn": "Availability: Remote (Spain & International)",
    "disponibilidadEs": "Disponibilidad: Remoto (España e Internacional)",
    "recomendacionesEn": "2 Formal Recommendation Letters Available (Software Engineering & Management)",
    "recomendacionesEs": "2 Cartas Formales de Recomendación Disponibles (Desarrollo de Software y Gestión)",
    "ogImage": "https://barjad-cloud.github.io/resume/assets/img/daniel_barja_photo.png"
};

  const VARIANTS_META = {
    "all": {
        "id": "all",
        "showAll": true,
        "generatePdf": true,
        "labelEn": "All",
        "labelEs": "Todo",
        "tituloEn": "Functional Analyst, WFM Implementation Consultant & Full-Stack Developer",
        "tituloEs": "Analista Funcional, Consultor de Implantación WFM y Desarrollador Full-Stack",
        "metaTitleEn": "Daniel Barja Centeno - Complete Profile (Software, Analysis & Operations)",
        "metaTitleEs": "Daniel Barja Centeno - Perfil Completo (Software, Análisis y Operaciones)",
        "headlineEn": "Complete track record combining software engineering, WFM functional analysis, and operational leadership.",
        "headlineEs": "Trayectoria completa combinando ingeniería de software, análisis funcional WFM y liderazgo operativo.",
        "pdfTargetPages": 2,
        "contactSubjectEn": "Contact regarding your Resume — Daniel Barja Centeno",
        "contactSubjectEs": "Contacto sobre tu Currículum — Daniel Barja Centeno"
    },
    "implantacion": {
        "id": "implantacion",
        "showAll": false,
        "generatePdf": true,
        "labelEn": "Analyst / Implementation",
        "labelEs": "Analista / Implantación",
        "tituloEn": "Functional Analyst & Software Implementation Consultant",
        "tituloEs": "Analista Funcional y Consultor de Implantación de Software",
        "metaTitleEn": "Daniel Barja Centeno - Functional Analyst & Implementation Consultant",
        "metaTitleEs": "Daniel Barja Centeno - Analista Funcional y Consultor de Implantación",
        "headlineEn": "Custom software with real users: debate tournament platform (~1,000 participants/year) and multi-restaurant WFM & payroll systems.",
        "headlineEs": "Software a medida con usuarios reales: aplicación para torneos (~1.000 participantes/año) y sistemas de turnos y nóminas para una red de restaurantes.",
        "pdfTargetPages": 2,
        "contactSubjectEn": "Inquiry — Functional Analyst / Software Implementation",
        "contactSubjectEs": "Contacto — Analista Funcional / Implantación de Software"
    },
    "fullstack": {
        "id": "fullstack",
        "showAll": false,
        "generatePdf": true,
        "labelEn": "Full-Stack Developer",
        "labelEs": "Desarrollador Full-Stack",
        "tituloEn": "Full-Stack Web Developer & Application Analyst",
        "tituloEs": "Desarrollador Web Full-Stack y Analista de Aplicaciones",
        "metaTitleEn": "Daniel Barja Centeno - Full-Stack Web Developer & Application Analyst",
        "metaTitleEs": "Daniel Barja Centeno - Desarrollador Web Full-Stack y Analista de Aplicaciones",
        "headlineEn": "End-to-end web & desktop software engineering (Angular, TypeScript, Node.js, PHP, SQL).",
        "headlineEs": "Ingeniería de software web y de escritorio de extremo a extremo (Angular, TypeScript, Node.js, PHP, SQL).",
        "pdfTargetPages": 2,
        "contactSubjectEn": "Inquiry — Full-Stack Web Developer",
        "contactSubjectEs": "Contacto — Desarrollador Web Full-Stack"
    },
    "hosteleria": {
        "id": "hosteleria",
        "showAll": false,
        "generatePdf": true,
        "labelEn": "Restaurant Operations",
        "labelEs": "Restauración y Operaciones",
        "tituloEn": "Restaurant General Manager & Operations Lead",
        "tituloEs": "Gerente General de Restaurante y Responsable de Operaciones",
        "metaTitleEn": "Daniel Barja Centeno - Restaurant General Manager & Operations Lead",
        "metaTitleEs": "Daniel Barja Centeno - Gerente General de Operaciones y Hostelería",
        "headlineEn": "15+ years leading 24/7 operations, 65+ staff teams, P&L growth, and #1 national quality rankings.",
        "headlineEs": "Más de 15 años liderando operativa 24/7, equipos de 65+ personas, P&L y calidad n.º 1 en España.",
        "pdfTargetPages": 2,
        "contactSubjectEn": "Inquiry — Operations & General Management",
        "contactSubjectEs": "Contacto — Dirección de Operaciones / Gerencia"
    }
};

  const CV_SSOT = {
    "$schema": "../schemas/cv.schema.json",
    "meta": {
        "project": "DBC - Resume",
        "version": "v1.0.1",
        "date": "2026-12-07",
        "author": "barjad",
        "defaultLang": "es",
        "defaultVariant": "implantacion",
        "canonicalUrl": "https://barjad-cloud.github.io/resume/",
        "ogImage": "https://barjad-cloud.github.io/resume/assets/img/daniel_barja_photo.png",
        "metaDescription": {
            "es": "Currículum Web e Impresión A4 (ES/EN) de Daniel Barja Centeno — Analista Funcional, Implantación WFM, Desarrollador Full-Stack y Dirección Operativa.",
            "en": "Web & Print-Ready Bilingual Resume (ES/EN) of Daniel Barja Centeno — Functional Analyst, WFM Implementation, Full-Stack Developer & Operations Leadership."
        },
        "seoKnowsAbout": [
            "Application Analysis",
            "WFM Implementation",
            "SQL",
            "Angular",
            "TypeScript",
            "JavaScript",
            "Node.js",
            "PHP",
            "MySQL",
            "UAT",
            "Operational Leadership"
        ]
    },
    "contact": {
        "nombreCompleto": "Daniel Barja Centeno",
        "nombreVcard": "Barja Centeno;Daniel;;;",
        "telefonoPartes": [
            "+34",
            "601",
            "732",
            "537"
        ],
        "emailPartes": [
            "barjad",
            "gmail.com"
        ],
        "linkedinUrl": "https://www.linkedin.com/in/daniel-b-351320157/",
        "githubUrl": "https://github.com/barjad-cloud",
        "webUrl": "https://barjad-cloud.github.io/resume/",
        "ciudad": "A Coruña",
        "region": "Galicia",
        "paisCodigo": "ES",
        "ubicacion": {
            "es": "A Coruña, Galicia, España",
            "en": "A Coruña, Galicia, Spain"
        },
        "disponibilidad": {
            "es": "Disponibilidad: Remoto (España e Internacional)",
            "en": "Availability: Remote (Spain & International)"
        },
        "recomendaciones": {
            "es": "2 Cartas Formales de Recomendación Disponibles (Desarrollo de Software y Gestión)",
            "en": "2 Formal Recommendation Letters Available (Software Engineering & Management)"
        }
    },
    "profilesCatalog": [
        {
            "id": "all",
            "showAll": true,
            "generatePdf": true,
            "label": {
                "es": "Todo",
                "en": "All"
            },
            "roleTitle": {
                "es": "Analista Funcional, Consultor de Implantación WFM y Desarrollador Full-Stack",
                "en": "Functional Analyst, WFM Implementation Consultant & Full-Stack Developer"
            },
            "metaTitle": {
                "es": "Daniel Barja Centeno - Perfil Completo (Software, Análisis y Operaciones)",
                "en": "Daniel Barja Centeno - Complete Profile (Software, Analysis & Operations)"
            },
            "headline": {
                "es": "Trayectoria completa combinando ingeniería de software, análisis funcional WFM y liderazgo operativo.",
                "en": "Complete track record combining software engineering, WFM functional analysis, and operational leadership."
            },
            "sectionOrder": [
                "profile",
                "highlights",
                "experience",
                "stack",
                "projects",
                "education",
                "languages"
            ],
            "highlightTags": [],
            "targetKeywordsVisible": [
                "Angular",
                "TypeScript",
                "SQL",
                "WFM",
                "Implantación",
                "Liderazgo"
            ],
            "contactSubject": {
                "es": "Contacto sobre tu Currículum — Daniel Barja Centeno",
                "en": "Contact regarding your Resume — Daniel Barja Centeno"
            },
            "pdfTargetPages": 2
        },
        {
            "id": "implantacion",
            "showAll": false,
            "generatePdf": true,
            "label": {
                "es": "Analista / Implantación",
                "en": "Analyst / Implementation"
            },
            "roleTitle": {
                "es": "Analista Funcional y Consultor de Implantación de Software",
                "en": "Functional Analyst & Software Implementation Consultant"
            },
            "metaTitle": {
                "es": "Daniel Barja Centeno - Analista Funcional y Consultor de Implantación",
                "en": "Daniel Barja Centeno - Functional Analyst & Implementation Consultant"
            },
            "headline": {
                "es": "Software a medida con usuarios reales: aplicación para torneos (~1.000 participantes/año) y sistemas de turnos y nóminas para una red de restaurantes.",
                "en": "Custom software with real users: debate tournament platform (~1,000 participants/year) and multi-restaurant WFM & payroll systems."
            },
            "sectionOrder": [
                "profile",
                "highlights",
                "experience",
                "stack",
                "projects",
                "education",
                "languages"
            ],
            "highlightTags": [
                "leadership",
                "sql"
            ],
            "targetKeywordsVisible": [
                "WFM",
                "Análisis Funcional",
                "UAT",
                "SQL",
                "Nóminas",
                "Formación a Usuarios"
            ],
            "contactSubject": {
                "es": "Contacto — Analista Funcional / Implantación de Software",
                "en": "Inquiry — Functional Analyst / Software Implementation"
            },
            "pdfTargetPages": 2
        },
        {
            "id": "fullstack",
            "showAll": false,
            "generatePdf": true,
            "label": {
                "es": "Desarrollador Full-Stack",
                "en": "Full-Stack Developer"
            },
            "roleTitle": {
                "es": "Desarrollador Web Full-Stack y Analista de Aplicaciones",
                "en": "Full-Stack Web Developer & Application Analyst"
            },
            "metaTitle": {
                "es": "Daniel Barja Centeno - Desarrollador Web Full-Stack y Analista de Aplicaciones",
                "en": "Daniel Barja Centeno - Full-Stack Web Developer & Application Analyst"
            },
            "headline": {
                "es": "Ingeniería de software web y de escritorio de extremo a extremo (Angular, TypeScript, Node.js, PHP, SQL).",
                "en": "End-to-end web & desktop software engineering (Angular, TypeScript, Node.js, PHP, SQL)."
            },
            "sectionOrder": [
                "profile",
                "highlights",
                "stack",
                "experience",
                "projects",
                "education",
                "languages"
            ],
            "highlightTags": [
                "angular",
                "typescript",
                "node"
            ],
            "targetKeywordsVisible": [
                "Angular",
                "TypeScript",
                "Node.js",
                "PHP",
                "MySQL",
                "Git"
            ],
            "contactSubject": {
                "es": "Contacto — Desarrollador Web Full-Stack",
                "en": "Inquiry — Full-Stack Web Developer"
            },
            "pdfTargetPages": 2
        },
        {
            "id": "hosteleria",
            "showAll": false,
            "generatePdf": true,
            "label": {
                "es": "Restauración y Operaciones",
                "en": "Restaurant Operations"
            },
            "roleTitle": {
                "es": "Gerente General de Restaurante y Responsable de Operaciones",
                "en": "Restaurant General Manager & Operations Lead"
            },
            "metaTitle": {
                "es": "Daniel Barja Centeno - Gerente General de Operaciones y Hostelería",
                "en": "Daniel Barja Centeno - Restaurant General Manager & Operations Lead"
            },
            "headline": {
                "es": "Más de 15 años liderando operativa 24/7, equipos de 65+ personas, P&L y calidad n.º 1 en España.",
                "en": "15+ years leading 24/7 operations, 65+ staff teams, P&L growth, and #1 national quality rankings."
            },
            "sectionOrder": [
                "profile",
                "highlights",
                "experience",
                "education",
                "stack",
                "projects",
                "languages"
            ],
            "highlightTags": [
                "leadership",
                "operations"
            ],
            "targetKeywordsVisible": [
                "Gerente",
                "P&L",
                "Equipos 65+",
                "WFM",
                "APPCC",
                "Auditorías"
            ],
            "contactSubject": {
                "es": "Contacto — Dirección de Operaciones / Gerencia",
                "en": "Inquiry — Operations & General Management"
            },
            "pdfTargetPages": 2
        }
    ],
    "sections": [
        {
            "id": "profile",
            "order": 1,
            "label": {
                "es": "Resumen",
                "en": "Summary"
            },
            "title": {
                "es": "Resumen Profesional",
                "en": "Professional Summary"
            },
            "speech": {
                "es": "¡Hola! Bienvenido a mi\ntrayectoria profesional.",
                "en": "Hi! Welcome to my\nprofessional journey."
            },
            "layout": "single",
            "customClass": "",
            "containerClass": "",
            "collapsible": true,
            "hasFilterBadge": false,
            "pageBreakBefore": false
        },
        {
            "id": "highlights",
            "order": 2,
            "label": {
                "es": "Logros Clave",
                "en": "Key Highlights"
            },
            "title": {
                "es": "Logros Clave",
                "en": "Key Highlights"
            },
            "speech": {
                "es": "Impacto verificado en\nsoftware y operaciones.",
                "en": "Verified impact across\nsoftware and operations."
            },
            "layout": "single",
            "customClass": "",
            "containerClass": "",
            "collapsible": true,
            "hasFilterBadge": false,
            "pageBreakBefore": false
        },
        {
            "id": "experience",
            "order": 3,
            "label": {
                "es": "Experiencia",
                "en": "Experience"
            },
            "title": {
                "es": "Experiencia Profesional",
                "en": "Professional Experience"
            },
            "speech": {
                "es": "Experiencia adaptada a\ncada perfil de destino.",
                "en": "Experience tailored to\neach target profile."
            },
            "speechSecondary": {
                "es": "Evolución continua:\ndel análisis a la entrega.",
                "en": "Continuous evolution:\nfrom analysis to delivery."
            },
            "layout": "single",
            "customClass": "",
            "containerClass": "",
            "collapsible": true,
            "hasFilterBadge": true,
            "pageBreakBefore": false
        },
        {
            "id": "stack",
            "order": 4,
            "label": {
                "es": "Competencias",
                "en": "Competencies"
            },
            "title": {
                "es": "Stack Técnico y Competencias",
                "en": "Technical Stack & Competencies"
            },
            "speech": {
                "es": "Tecnologías, SQL y\nanálisis funcional.",
                "en": "Technologies, SQL and\nfunctional analysis."
            },
            "layout": "single",
            "customClass": "",
            "containerClass": "",
            "collapsible": true,
            "hasFilterBadge": true,
            "pageBreakBefore": false
        },
        {
            "id": "projects",
            "order": 5,
            "label": {
                "es": "Proyectos",
                "en": "Projects"
            },
            "title": {
                "es": "Proyectos Destacados",
                "en": "Featured Projects"
            },
            "speech": {
                "es": "De reglas de negocio a\nsistemas fiables.",
                "en": "From business rules to\nreliable systems."
            },
            "layout": "single",
            "customClass": "",
            "containerClass": "",
            "collapsible": true,
            "hasFilterBadge": true,
            "pageBreakBefore": false
        },
        {
            "id": "education",
            "order": 6,
            "label": {
                "es": "Formación",
                "en": "Education"
            },
            "title": {
                "es": "Formación Académica y Certificaciones",
                "en": "Education & Certifications"
            },
            "speech": {
                "es": "DAI 8,0/10, UDC y\nformación continua.",
                "en": "DAI 8.0/10, UDC &\ncontinuous learning."
            },
            "layout": "single",
            "customClass": "",
            "containerClass": "",
            "collapsible": true,
            "hasFilterBadge": true,
            "pageBreakBefore": false
        },
        {
            "id": "languages",
            "order": 7,
            "label": {
                "es": "Idiomas",
                "en": "Languages"
            },
            "title": {
                "es": "Idiomas",
                "en": "Languages"
            },
            "speech": {
                "es": "Español y gallego nativos,\ninglés profesional.",
                "en": "Native Spanish & Galician,\nProfessional English."
            },
            "layout": "single",
            "customClass": "",
            "containerClass": "",
            "collapsible": true,
            "hasFilterBadge": false,
            "pageBreakBefore": false
        },
        {
            "id": "closing",
            "order": 8,
            "label": {
                "es": "Cierre",
                "en": "Closing"
            },
            "title": {
                "es": "",
                "en": ""
            },
            "layout": "single",
            "customClass": "",
            "containerClass": "",
            "collapsible": false,
            "hasFilterBadge": false,
            "pageBreakBefore": false
        }
    ],
    "profile": {
        "paragraphs": [
            {
                "id": "p_talkk",
                "default": {
                    "visible": true,
                    "compact": true,
                    "weight": 10,
                    "text": {
                        "es": "Desde 2018 desarrollo y mantengo, como único desarrollador, la aplicación con la que se gestionan dos torneos de los programas de éxito escolar de la **Fundación Barrié**, organizados con **TALKK, Escuela de Oratoria y Debate**: el **Torneo de Debate Académico de Galicia (9 ediciones)** y el **Torneo Escolar de Oratoria (6 ediciones)**, con **~500 participantes por edición (~1.000/año)** y entre 10 y 15 miembros de jurado.",
                        "en": "Since 2018, I have developed and maintained—as sole developer—the application powering two school tournaments for **Fundación Barrié** organized with **TALKK (School of Debate & Oratory)**: the **Galicia Academic Debate Tournament (9 editions)** and the **School Oratory Tournament (6 editions)**, handling **~500 participants per edition (~1,000/year)** and 10–15 judges."
                    }
                },
                "profiles": {
                    "fullstack": {
                        "visible": true,
                        "weight": 10,
                        "text": {
                            "es": "Desarrollador **Web Full-Stack y Analista de Aplicaciones**, titulado como **Técnico Superior en Desarrollo de Aplicaciones Informáticas** por el Centro de Estudios Superiores Caixa Galicia (**Nota media: 8,0 / 10**), con estudios universitarios cursados en **Ingeniería Técnica en Informática de Gestión** (UDC). Trayectoria creando aplicaciones web y de escritorio en producción (**Angular, TypeScript, JavaScript, Node.js, PHP, SQL**), bases de datos relacionales y motores estadísticos—incluida la suite de torneos de **TALKK y Fundación Barrié** (~1.000 participantes/año).",
                            "en": "Results-driven **Full-Stack Web Developer & Application Analyst**, holding a **Higher Technician Degree in Computer Applications Development** from Centro de Estudios Superiores Caixa Galicia (**GPA: 8.0 / 10**) alongside university coursework in **Technical Engineering in Management Informatics** (UDC). Proven track record building production web and desktop applications (**Angular, TypeScript, JavaScript, Node.js, PHP, SQL**), relational schemas, and statistical engines—including **TALKK & Fundación Barrié's** tournament suite (~1,000 participants/year)."
                        }
                    },
                    "hosteleria": {
                        "visible": false
                    }
                }
            },
            {
                "id": "p_ops",
                "default": {
                    "visible": true,
                    "compact": true,
                    "weight": 20,
                    "text": {
                        "es": "Antes pasé 13 años en McDonald's hasta dirigir el restaurante con más ventas de Galicia; allí diseñé las herramientas de cuadrantes, nóminas y cierres diarios adoptadas por toda la organización y formé parte del **grupo de trabajo nacional que definió los flujos de la aplicación web WFM de planificación de turnos en Madrid**. Conozco el software desde los dos lados: lo construyo y sé cómo lo necesita quien lo usa en directo.",
                        "en": "Previously, I spent 13 years at McDonald's—rising to lead Galicia's highest-revenue restaurant—where I engineered the standardized scheduling, payroll, and daily closing tools adopted across the organization and joined the **national WFM scheduling web application working group in Madrid**. I understand software from both sides: I build it and know how operational teams use it live."
                    }
                },
                "profiles": {
                    "fullstack": {
                        "visible": true,
                        "weight": 20,
                        "text": {
                            "es": "Combina ingeniería de software de ciclo completo con **más de 15 años de liderazgo operativo** (equipos de 65+ personas, grupo nacional WFM en Madrid, sistemas multi-restaurante de turnos/nóminas/PM) y flujos de calidad asistidos por IA, resolviendo incidencias críticas en horas y formando a usuarios no técnicos.",
                            "en": "Combines full-lifecycle software engineering with **15+ years of operational leadership** (65+ staff teams, national WFM working group in Madrid, multi-restaurant scheduling/payroll/PM systems) and AI-assisted quality workflows, delivering critical hotfixes within hours and onboarding non-technical users."
                        }
                    },
                    "hosteleria": {
                        "visible": true,
                        "weight": 5,
                        "text": {
                            "es": "**Gerente General con más de 15 años de experiencia en restauración de alto volumen (24/7/365)** liderando equipos de **más de 65 personas (~20 gerentes y ~45 empleados)** en el restaurante de mayor facturación de Galicia. Especializado en crecimiento sostenido de ventas (**+11,4% interanual / +229.000 €**), optimización de **P&L y mano de obra**, formación de nuevos gerentes y excelencia en calidad (**n.º 1 de España entre 488 restaurantes** y **94,8%–100%** en auditorías externas).",
                            "en": "**General Manager with 15+ years in high-volume 24/7/365 restaurant operations**, leading **65+ person teams (~20 managers, ~45 crew)** at Galicia's highest-selling restaurant. Proven track record in sustained revenue growth (**+11.4% YoY / +€229k**), **P&L and labor optimization**, management onboarding, and quality excellence (**#1 in Spain out of 488 restaurants** and **94.8%–100%** in external audits)."
                        }
                    }
                }
            }
        ]
    },
    "highlights": {
        "items": [
            {
                "id": "hl1",
                "tags": [
                    "angular",
                    "typescript",
                    "node",
                    "php",
                    "sql"
                ],
                "default": {
                    "visible": true,
                    "compact": true,
                    "weight": 10,
                    "text": {
                        "es": "**Software en Producción y Soporte en Vivo (2018 – Actualidad):** Único desarrollador de la suite de torneos y analítica de **TALKK y Fundación Barrié** (9 ediciones de Debate + 6 de Oratoria, ~1.000 participantes/año), avalado mediante carta de recomendación por su asesoría tecnológica y hotfixes en pocas horas.",
                        "en": "**Production Software & Live Support (2018 – Present):** Sole developer of **TALKK & Fundación Barrié's** tournament and analytics suite (9 Debate + 6 Oratory editions, ~1,000 participants/year), endorsed by formal recommendation for tech advisory and critical hotfixes within hours."
                    }
                },
                "profiles": {
                    "hosteleria": {
                        "visible": false
                    }
                }
            },
            {
                "id": "hl2",
                "tags": [
                    "sql",
                    "leadership"
                ],
                "default": {
                    "visible": true,
                    "compact": true,
                    "weight": 20,
                    "text": {
                        "es": "**Análisis Funcional WFM y Despliegue Multi-Restaurante:** Miembro del **grupo de trabajo nacional de la aplicación web WFM en Madrid** y creador del sistema estándar de cuadrantes, nóminas y Product Mix (PM) adoptado por todos los restaurantes de la organización.",
                        "en": "**WFM Functional Analysis & Multi-Restaurant Rollout:** Selected for the **national WFM scheduling web app working group in Madrid** and built a standardized roster, payroll, and Product Mix (PM) system adopted across 100% of the organization's restaurants."
                    }
                },
                "profiles": {
                    "hosteleria": {
                        "visible": true,
                        "weight": 20,
                        "text": {
                            "es": "**Sistemas de Planificación WFM y Centro Provincial de Formación:** Creador del sistema de cuadrantes, horas complementarias y nóminas adoptado por toda la organización, participante en el **grupo nacional WFM en Madrid** y director del restaurante escuela para nuevos gerentes.",
                            "en": "**WFM Workforce Systems & Provincial Training Hub:** Engineered the organization-wide scheduling, complementary hours, and payroll system, joined the **national WFM working group in Madrid**, and led the primary training restaurant for new managers."
                        }
                    }
                }
            },
            {
                "id": "hl3",
                "tags": [
                    "angular",
                    "typescript",
                    "node",
                    "php",
                    "sql"
                ],
                "default": {
                    "visible": true,
                    "compact": true,
                    "weight": 30,
                    "text": {
                        "es": "**Rigor Técnico y Académico:** Nota media de 8,0 / 10 en Desarrollo de Aplicaciones Informáticas (DAI) y **100% en exámenes finales** en certificaciones de Angular, Node.js, PHP, SQL y jQuery.",
                        "en": "**Technical & Academic Rigor:** 8.0 / 10 GPA in Computer Applications Development (DAI) and **100% final exam scores** in Angular, Node.js, PHP, SQL, and jQuery certifications."
                    }
                },
                "profiles": {
                    "hosteleria": {
                        "visible": false
                    }
                }
            },
            {
                "id": "hl4",
                "tags": [
                    "leadership",
                    "operations"
                ],
                "default": {
                    "visible": true,
                    "compact": false,
                    "weight": 40,
                    "text": {
                        "es": "**Liderazgo Operativo y Métricas Verificadas:** Dirección del restaurante 24/7/365 líder en ventas de Galicia (~65+ personas, +11,4% ventas / +229.000 €), n.º 1 de España entre 488 restaurantes en Mystery Shopper (26 s) y 94,8%–100% en auditorías externas.",
                        "en": "**Operational Leadership & Verified Metrics:** Directed Galicia's #1 highest-revenue 24/7/365 restaurant (~65+ staff, +11.4% YoY sales / +€229k), ranked #1 in Spain out of 488 restaurants in Mystery Shopper (26s), and 94.8%–100% in external audits."
                    }
                },
                "profiles": {
                    "hosteleria": {
                        "visible": true,
                        "compact": true,
                        "weight": 10,
                        "text": {
                            "es": "**Resultados Comerciales y Calidad n.º 1 Nacional:** Crecimiento sostenido en el restaurante líder de Galicia (**+11,4% ventas / +229.000 €**, **+7,3% ticket medio**, **+10.000 clientes** en 2017), **n.º 1 de España entre 488 restaurantes** en Mystery Shopper (**26 s** en mostrador) y **94,8%–100%** en auditorías Eurofins/CEV/BSV.",
                            "en": "**Commercial Growth & #1 National Quality:** Sustained growth at Galicia's top-selling restaurant (**+11.4% sales / +€229k**, **+7.3% avg ticket**, **+10,000 guests** in 2017), **#1 in Spain out of 488 restaurants** in Mystery Shopper (**26s** counter service), and **94.8%–100%** in Eurofins/CEV/BSV audits."
                        }
                    }
                }
            }
        ]
    },
    "experience": [
        {
            "id": "talkk",
            "category": "tech",
            "startDate": "2018-01",
            "endDate": "",
            "tags": [
                "angular",
                "typescript",
                "javascript",
                "node",
                "php",
                "sql",
                "git"
            ],
            "stack": [
                "Angular",
                "TypeScript",
                "Node.js",
                "PHP",
                "MySQL",
                "Electron",
                "REST APIs",
                "Git"
            ],
            "default": {
                "visible": true,
                "compact": true,
                "weight": 10,
                "role": {
                    "es": "Desarrollador Full-Stack Web y de Escritorio / Analista de Aplicaciones",
                    "en": "Full-Stack Web & Desktop Application Developer / Application Analyst"
                },
                "company": {
                    "es": "TALKK (Escuela de Oratoria y Debate) — A Coruña, España",
                    "en": "TALKK (School of Debate & Oratory) — A Coruña, Spain"
                },
                "date": {
                    "es": "2018 – Actualidad",
                    "en": "2018 – Present"
                },
                "bullets": [
                    {
                        "id": "b1",
                        "default": {
                            "visible": true,
                            "compact": true,
                            "weight": 10,
                            "text": {
                                "es": "**Problema y Alcance (Fundación Barrié):** Gestión integral en directo del **Torneo de Debate Académico de Galicia (9 ediciones)** y el **Torneo Escolar de Oratoria (6 ediciones)** (~500 participantes cada uno, ~1.000/año, 10–15 jueces), registrando enfrentamientos y generando informes de competencias.",
                                "en": "**Problem & Scope (Fundación Barrié):** Digitized live management for the **Galicia Academic Debate Tournament (9 editions)** and **School Oratory Tournament (6 editions)** (~500 participants each, ~1,000/year, 10–15 judges), tracking matchups and computing competency reports."
                            }
                        }
                    },
                    {
                        "id": "b2",
                        "default": {
                            "visible": true,
                            "compact": true,
                            "weight": 20,
                            "text": {
                                "es": "**Arquitectura e Implementación:** Toma de requisitos con dirección, selección tecnológica, diseño de base de datos relacional y desarrollo de versiones de escritorio y web, evolucionando la plataforma antes de cada edición.",
                                "en": "**Architecture & Implementation:** Gathered requirements with leadership, selected the stack, designed the relational database, and built both desktop and web applications—delivering annual improvements before each edition."
                            }
                        }
                    },
                    {
                        "id": "b3",
                        "default": {
                            "visible": true,
                            "compact": true,
                            "weight": 30,
                            "text": {
                                "es": "**Formación y Soporte Crítico en Vivo (SLA):** Formación a usuarios no técnicos, acompañamiento presencial en sede y entrega de correcciones o mejoras urgentes en pocas horas (avalado en carta de recomendación por la directora Alba Formoso).",
                                "en": "**User Onboarding & Live SLA Support:** Trained non-technical staff, provided on-site support during live tournaments, and delivered urgent hotfixes within hours—endorsed by Director Alba Formoso's recommendation letter."
                            }
                        }
                    }
                ],
                "quote": {
                    "visible": true,
                    "compact": false,
                    "text": {
                        "es": "\"Ha creado, diseñado, desarrollado e implementado diferentes aplicaciones informáticas para nuestra empresa, tanto de escritorio como web... demostrando siempre proactividad, recomendando las tecnologías más adecuadas a nuestras circunstancias y respondiendo a necesidades de última hora en cuestión de pocas horas.\"",
                        "en": "\"He has created, designed, developed, and implemented various software applications for our company, both desktop and web... always demonstrating proactivity, recommending the technologies best suited to our circumstances, and responding to last-minute needs within just a few hours.\""
                    },
                    "cite": {
                        "es": "— Alba Formoso, Directora en TALKK",
                        "en": "— Alba Formoso, Director at TALKK"
                    }
                }
            },
            "profiles": {
                "hosteleria": {
                    "visible": true,
                    "compact": false,
                    "weight": 40
                }
            }
        },
        {
            "id": "najoka_tech",
            "category": "tech",
            "startDate": "2010-01",
            "endDate": "2017-08",
            "tags": [
                "sql",
                "leadership"
            ],
            "stack": [
                "WFM",
                "Análisis Funcional",
                "UAT",
                "Cuadrantes",
                "Nóminas",
                "Product Mix"
            ],
            "default": {
                "visible": true,
                "compact": true,
                "weight": 20,
                "role": {
                    "es": "Herramientas Internas y Análisis Funcional (en paralelo a Gerencia)",
                    "en": "Internal Systems & Functional Analyst (parallel to Management)"
                },
                "company": {
                    "es": "McDonald's (Najoka, S.L.) — A Coruña y Perillo-Oleiros, España",
                    "en": "McDonald's (Najoka, S.L.) — A Coruña & Perillo-Oleiros, Spain"
                },
                "date": {
                    "es": "Hasta Ago 2017",
                    "en": "Until Aug 2017"
                },
                "bullets": [
                    {
                        "id": "b1",
                        "default": {
                            "visible": true,
                            "compact": true,
                            "weight": 10,
                            "text": {
                                "es": "**Sistema de Cuadrantes, Nóminas y Cierres:** Diseño de una arquitectura estándar de archivos y planificación adoptada por todos los restaurantes de la organización para automatizar turnos de plantilla y gerencia, horas complementarias, vacaciones, datos de nóminas, cierres diarios (mano de obra/PM) y análisis de stock, rendimiento (yield) y promociones.",
                                "en": "**Organization-Wide Scheduling, Payroll & Closing System:** Designed a standardized file and workforce planning architecture adopted across all restaurants in the organization, automating crew/management rosters, complementary hours, holidays, payroll inputs, daily labor/PM closings, promotional campaigns, and stock/yield analysis."
                            }
                        }
                    },
                    {
                        "id": "b2",
                        "default": {
                            "visible": true,
                            "compact": true,
                            "weight": 20,
                            "text": {
                                "es": "**Grupo de Trabajo Nacional de WFM (Madrid):** Seleccionado para definir flujos funcionales y preparar el despliegue estatal de la aplicación web de planificación de horarios y turnos (**WFM**).",
                                "en": "**National WFM Working Group (Madrid):** Selected to define functional workflows, requirements, and rollout readiness for the nationwide **WFM (Workforce Management)** shift-scheduling web application."
                            }
                        }
                    },
                    {
                        "id": "b3",
                        "default": {
                            "visible": true,
                            "compact": true,
                            "weight": 30,
                            "text": {
                                "es": "**Evaluación Digital en Tableta:** Implantación de evaluaciones de gerencia con criterios ponderados, seguimiento semanal de KPIs y programa de incentivos por puntos.",
                                "en": "**Digital Management Evaluation:** Deployed tablet-based performance reviews with weighted scoring models, weekly KPI tracking, and an employee incentive points system."
                            }
                        }
                    }
                ]
            },
            "profiles": {
                "fullstack": {
                    "weight": 30
                },
                "hosteleria": {
                    "visible": false
                }
            }
        },
        {
            "id": "desktop",
            "category": "tech",
            "startDate": "2005-06",
            "endDate": "2006-05",
            "tags": [
                "support"
            ],
            "stack": [
                "Hardware",
                "Redes LAN/TCP-IP",
                "Windows / Linux",
                "Soporte Directo"
            ],
            "default": {
                "visible": true,
                "compact": true,
                "weight": 30,
                "role": {
                    "es": "Técnico de Soporte Informático",
                    "en": "IT Support Technician"
                },
                "company": {
                    "es": "Desktop Servicios Informáticos — A Coruña, España",
                    "en": "Desktop Servicios Informáticos — A Coruña, Spain"
                },
                "date": {
                    "es": "Jun 2005 – May 2006",
                    "en": "Jun 2005 – May 2006"
                },
                "bullets": [
                    {
                        "id": "b1",
                        "default": {
                            "visible": true,
                            "compact": true,
                            "weight": 10,
                            "text": {
                                "es": "Diagnóstico y resolución de incidencias de hardware, software y red local; montaje de equipos, instalación de sistemas y atención directa a usuarios.",
                                "en": "Diagnosed and resolved hardware, OS, software, and LAN incidents; handled custom PC assembly and direct end-user technical support."
                            }
                        }
                    }
                ]
            },
            "profiles": {
                "fullstack": {
                    "weight": 25
                },
                "hosteleria": {
                    "visible": false
                }
            }
        },
        {
            "id": "mcdSantiago",
            "category": "operations",
            "startDate": "2021-10",
            "endDate": "",
            "tags": [
                "leadership",
                "operations"
            ],
            "stack": [
                "WFM",
                "ERP",
                "P&L",
                "Auditorías de Calidad"
            ],
            "default": {
                "visible": true,
                "compact": true,
                "weight": 40,
                "role": {
                    "es": "Gerente de Restaurante y Responsable de Operaciones",
                    "en": "Restaurant Manager & Operations Lead"
                },
                "company": {
                    "es": "McDonald's — Santiago de Compostela, España",
                    "en": "McDonald's — Santiago de Compostela, Spain"
                },
                "date": {
                    "es": "Oct 2021 – Actualidad",
                    "en": "Oct 2021 – Present"
                },
                "bullets": [
                    {
                        "id": "b1",
                        "default": {
                            "visible": true,
                            "compact": true,
                            "weight": 10,
                            "text": {
                                "es": "Dirección de la operativa diaria en picos de demanda; control de cuenta de resultados (P&L), inventario, facturas, costes de mano de obra y auditorías externas de calidad y seguridad alimentaria.",
                                "en": "Directing daily operations under peak demand; overseeing P&L, inventory, invoicing, labor cost optimization, and external quality/food safety audits."
                            }
                        }
                    }
                ]
            },
            "profiles": {
                "hosteleria": {
                    "visible": true,
                    "compact": true,
                    "weight": 10
                }
            }
        },
        {
            "id": "najoka_ops",
            "category": "operations",
            "startDate": "2004-08",
            "endDate": "2017-08",
            "tags": [
                "leadership",
                "operations"
            ],
            "stack": [
                "Equipos 65+",
                "Formación de Gerentes",
                "P&L",
                "APPCC"
            ],
            "default": {
                "visible": true,
                "compact": true,
                "weight": 50,
                "role": {
                    "es": "Gerente General de Restaurante (Operaciones y Dirección de Equipos)",
                    "en": "Restaurant General Manager (Operations & Team Leadership)"
                },
                "company": {
                    "es": "McDonald's (Najoka, S.L.) — A Coruña y Perillo-Oleiros, España",
                    "en": "McDonald's (Najoka, S.L.) — A Coruña & Perillo-Oleiros, Spain"
                },
                "date": {
                    "es": "Ago 2004 – Ago 2017",
                    "en": "Aug 2004 – Aug 2017"
                },
                "bullets": [
                    {
                        "id": "b1",
                        "default": {
                            "visible": true,
                            "compact": true,
                            "weight": 10,
                            "text": {
                                "es": "Inicio a tiempo parcial compaginado con Informática (2 años Entrenador Certificado, 4 años Encargado de Turno) hasta **Gerente General (Jul 2013)** del restaurante 24 h líder en ventas de Galicia (~65 personas: ~20 gerentes y ~45 empleados), siendo el centro principal de formación de nuevos gerentes.",
                                "en": "Progressed from part-time crew while studying IT (2 years Certified Trainer, 4 years Shift Manager) to **General Manager (Jul 2013)** of Galicia's highest-selling 24/7 restaurant (~65 staff: ~20 managers, ~45 crew), serving as the organization's primary management training hub."
                            }
                        }
                    },
                    {
                        "id": "b2",
                        "default": {
                            "visible": true,
                            "compact": true,
                            "weight": 20,
                            "text": {
                                "es": "Clasificado **n.º 1 de España entre 488 restaurantes** (Mystery Shopper mostrador, 26 s de servicio); en 2017: **+11,4% ventas (+229.000 €)**, +7,3% ticket medio y +10.000 clientes (+3,8%); auditorías externas de calidad entre **94,8% y 100%**.",
                                "en": "Ranked **#1 in Spain out of 488 restaurants** (Mystery Shopper: 26s counter service); 2017 growth: **+11.4% sales (+€229k)**, +7.3% average ticket, +10,000 guests (+3.8%); external quality/safety audits **94.8%–100%**."
                            }
                        }
                    },
                    {
                        "id": "b3",
                        "default": {
                            "visible": true,
                            "compact": false,
                            "weight": 30,
                            "text": {
                                "es": "Marketing local y multimedia: logotipos corporativos, vallas (Alfonso Molina), rotulación de autobuses, mupis, cartelería y vídeos promocionales (conciertos de Riazor).",
                                "en": "Local brand marketing & multimedia: corporate logos, Alfonso Molina billboards, bus wraps, street furniture ads, event posters, and Riazor concert promotional videos."
                            }
                        }
                    }
                ],
                "quote": {
                    "visible": true,
                    "compact": false,
                    "text": {
                        "es": "\"Desde la fecha inicial desempeñó todas las funciones del restaurante, desde empleado hasta alcanzar la categoría de Gerente General... mostrando siempre una gran capacidad de trabajo en equipo, excelente disposición ante nuevos retos y oportunidades, adaptabilidad a nuevas tareas y responsabilidades, buen trato con el público y compañeros y conducta de total confianza.\"",
                        "en": "\"From day one, he performed every role in the restaurant, progressing from crew member to General Manager... always showing great capacity for teamwork, an excellent attitude toward new challenges and opportunities, adaptability to new tasks and responsibilities, great rapport with customers and colleagues, and complete trustworthiness.\""
                    },
                    "cite": {
                        "es": "— Miguel A. Expósito V., Coordinador en Najoka, S.L.",
                        "en": "— Miguel A. Expósito V., Coordinator at Najoka, S.L."
                    }
                }
            },
            "profiles": {
                "hosteleria": {
                    "visible": true,
                    "compact": true,
                    "weight": 20,
                    "bullets": {
                        "b3": {
                            "compact": true
                        }
                    },
                    "quoteCompact": true
                }
            }
        },
        {
            "id": "advisor",
            "category": "operations",
            "startDate": "2017-11",
            "endDate": "2018-07",
            "tags": [
                "operations"
            ],
            "stack": [
                "Reingeniería de Procesos",
                "Auditoría de Costes",
                "Control de Stock"
            ],
            "default": {
                "visible": true,
                "compact": false,
                "weight": 60,
                "role": {
                    "es": "Asesor de Procesos de Negocio y Operaciones",
                    "en": "Operational & Business Process Advisor"
                },
                "company": {
                    "es": "Ágora SL (Dic 2017 – Jul 2018) e Il Mercato Pizzería (Nov 2017 – Jul 2018) — A Coruña",
                    "en": "Ágora SL (Dec 2017 – Jul 2018) & Il Mercato Pizzería (Nov 2017 – Jul 2018) — A Coruña"
                },
                "date": {
                    "es": "Nov 2017 – Jul 2018",
                    "en": "Nov 2017 – Jul 2018"
                },
                "bullets": [
                    {
                        "id": "b1",
                        "default": {
                            "visible": true,
                            "compact": false,
                            "weight": 10,
                            "text": {
                                "es": "Participación en el plan de negocio anual, revisión de procesos operativos e implantación de controles sistemáticos de facturas, procedimientos y stock.",
                                "en": "Participated in annual business planning, audited workflows, and implemented systematic invoice verification, procedure compliance, and stock controls."
                            }
                        }
                    }
                ]
            },
            "profiles": {
                "hosteleria": {
                    "visible": true,
                    "compact": true,
                    "weight": 30,
                    "bullets": {
                        "b1": {
                            "compact": true
                        }
                    }
                }
            }
        }
    ],
    "stack": {
        "noMatches": {
            "es": "Sin coincidencias en esta sección para el stack: ",
            "en": "No entries found in this section matching stack: "
        },
        "resetFilter": {
            "es": "Restablecer filtro",
            "en": "Reset filter"
        },
        "domains": [
            {
                "id": "domAnalysis",
                "tags": [
                    "leadership",
                    "sql",
                    "angular"
                ],
                "default": {
                    "visible": true,
                    "compact": true,
                    "weight": 10,
                    "name": {
                        "es": "Análisis Funcional y WFM",
                        "en": "Functional Analysis & WFM"
                    },
                    "plainBadge": {
                        "es": "Toma de Requisitos · Especificación Funcional y UAT · Planificación WFM y Nóminas · Formación a Usuarios · Soporte SLA en Vivo",
                        "en": "Requirements Gathering · Functional Spec & UAT · WFM Scheduling & Payroll · User Onboarding · Live SLA Support"
                    }
                },
                "profiles": {
                    "fullstack": {
                        "weight": 30
                    },
                    "hosteleria": {
                        "weight": 20
                    }
                }
            },
            {
                "id": "domFrontend",
                "tags": [
                    "angular",
                    "typescript",
                    "javascript"
                ],
                "badges": [
                    {
                        "name": "Angular (Signals / TypeScript)",
                        "target": "angular",
                        "title": "Filter by Angular"
                    },
                    {
                        "name": "JavaScript (ES6+)",
                        "target": "javascript",
                        "title": "Filter by JavaScript"
                    },
                    {
                        "name": "jQuery"
                    },
                    {
                        "name": "HTML5"
                    },
                    {
                        "name": "CSS3"
                    }
                ],
                "default": {
                    "visible": true,
                    "compact": true,
                    "weight": 20,
                    "name": {
                        "es": "Desarrollo Frontend",
                        "en": "Frontend Development"
                    }
                },
                "profiles": {
                    "fullstack": {
                        "weight": 10
                    },
                    "hosteleria": {
                        "compact": false
                    }
                }
            },
            {
                "id": "domBackend",
                "tags": [
                    "node",
                    "php"
                ],
                "badges": [
                    {
                        "name": "Node.js",
                        "target": "node",
                        "title": "Filter by Node.js"
                    },
                    {
                        "name": "PHP (OOP)",
                        "target": "php",
                        "title": "Filter by PHP"
                    },
                    {
                        "name": ".NET"
                    },
                    {
                        "name": "Visual Basic"
                    },
                    {
                        "name": "C++"
                    }
                ],
                "default": {
                    "visible": true,
                    "compact": true,
                    "weight": 30,
                    "name": {
                        "es": "Backend y Lenguajes",
                        "en": "Backend & Languages"
                    }
                },
                "profiles": {
                    "fullstack": {
                        "weight": 20
                    },
                    "hosteleria": {
                        "compact": false
                    }
                }
            },
            {
                "id": "domData",
                "tags": [
                    "sql"
                ],
                "badges": [
                    {
                        "name": "SQL",
                        "target": "sql",
                        "title": "Filter by SQL"
                    },
                    {
                        "name": "MySQL",
                        "target": "sql",
                        "title": "Filter by MySQL"
                    },
                    {
                        "name": "Microsoft Access"
                    },
                    {
                        "name": "MongoDB"
                    }
                ],
                "default": {
                    "visible": true,
                    "compact": true,
                    "weight": 40,
                    "name": {
                        "es": "Bases de Datos y Analítica",
                        "en": "Databases & Analytics"
                    },
                    "plainBadge": {
                        "es": "Diseño Relacional · Product Mix (PM) y Reporting Estadístico",
                        "en": "Relational Design · Product Mix (PM) & Statistical Reporting"
                    }
                },
                "profiles": {
                    "hosteleria": {
                        "weight": 30
                    }
                }
            },
            {
                "id": "domTools",
                "tags": [
                    "git",
                    "typescript",
                    "node"
                ],
                "badges": [
                    {
                        "name": "Git",
                        "target": "git",
                        "title": "Filter by Git"
                    },
                    {
                        "name": "GitHub",
                        "target": "git",
                        "title": "Filter by GitHub"
                    },
                    {
                        "name": {
                            "es": "Excel Experto (Macros / VBA)",
                            "en": "Expert Excel (Macros / VBA)"
                        },
                        "i18nKey": "stack.badgeExcel"
                    },
                    {
                        "name": "Photoshop / Illustrator"
                    }
                ],
                "default": {
                    "visible": true,
                    "compact": true,
                    "weight": 50,
                    "name": {
                        "es": "Herramientas, Automatización e IA",
                        "en": "Tools, Automation & AI"
                    },
                    "plainBadge": {
                        "es": "Flujos Asistidos por IA y Gobernanza Automatizada (@bss/foundation)",
                        "en": "AI-Assisted Workflows & Automated Governance (@bss/foundation)"
                    }
                },
                "profiles": {
                    "hosteleria": {
                        "weight": 10,
                        "name": {
                            "es": "Operaciones, P&L y Herramientas",
                            "en": "Operations, P&L & Tools"
                        },
                        "plainBadge": {
                            "es": "Gestión de P&L, APPCC, Cuadrantes WFM y Diseño Gráfico Local",
                            "en": "P&L Management, HACCP, WFM Scheduling & Local Graphic Design"
                        }
                    }
                }
            }
        ]
    },
    "projects": [
        {
            "id": "1",
            "tags": [
                "angular",
                "typescript",
                "javascript",
                "node",
                "php",
                "sql",
                "git"
            ],
            "default": {
                "visible": true,
                "compact": true,
                "weight": 10,
                "text": {
                    "es": "**Suite de Torneos de Debate y Oratoria (TALKK / Fundación Barrié):** Plataforma de escritorio y web en producción durante 9 ediciones de Debate y 6 de Oratoria (~1.000 participantes/año) con BD relacional e informes automáticos de competencias.",
                    "en": "**Debate & Oratory Tournament Suite (TALKK / Fundación Barrié):** Desktop and web platform in production across 9 Debate and 6 Oratory editions (~1,000 participants/year) with relational persistence and automated competency analytics."
                }
            },
            "profiles": {
                "hosteleria": {
                    "compact": false
                }
            }
        },
        {
            "id": "2",
            "tags": [
                "sql",
                "leadership"
            ],
            "default": {
                "visible": true,
                "compact": true,
                "weight": 20,
                "text": {
                    "es": "**Sistema Multi-Restaurante de Turnos, Nóminas y Product Mix:** Arquitectura estándar de cuadrantes, horas complementarias, nóminas y cierres diarios adoptada en toda la organización.",
                    "en": "**Multi-Restaurant WFM, Payroll & Product Mix System:** Standardized scheduling, complementary hours, payroll preparation, and daily closing analytics adopted across all franchise restaurants."
                }
            },
            "profiles": {
                "hosteleria": {
                    "weight": 10,
                    "compact": true
                }
            }
        },
        {
            "id": "3",
            "tags": [
                "leadership"
            ],
            "default": {
                "visible": true,
                "compact": false,
                "weight": 30,
                "text": {
                    "es": "**Especificación Funcional y UAT de App Web Nacional WFM:** Análisis de requisitos y validación de flujos en Madrid para el despliegue nacional.",
                    "en": "**National WFM Web App — Specification & UAT:** Cross-functional requirements analysis and workflow validation in Madrid for the nationwide WFM rollout."
                }
            }
        },
        {
            "id": "4",
            "tags": [
                "leadership"
            ],
            "default": {
                "visible": true,
                "compact": false,
                "weight": 40,
                "text": {
                    "es": "**Evaluación Digital Ponderada en Tableta:** Sistema de valoración de gerencia con criterios ponderados y seguimiento semanal de KPIs.",
                    "en": "**Tablet-Based Weighted Management Evaluation:** Digital leadership review system with weighted scoring criteria and weekly KPI tracking."
                }
            },
            "profiles": {
                "hosteleria": {
                    "compact": true,
                    "weight": 20
                }
            }
        }
    ],
    "education": {
        "degrees": [
            {
                "id": "1",
                "institution": "Centro de Estudios Superiores Caixa Galicia",
                "area": {
                    "es": "Desarrollo de Aplicaciones Informáticas",
                    "en": "Computer Applications Development"
                },
                "studyType": {
                    "es": "Técnico Superior",
                    "en": "Higher Technician Degree"
                },
                "startDate": "2003-09",
                "endDate": "2005-06",
                "score": "8.0 / 10",
                "default": {
                    "visible": true,
                    "compact": true,
                    "weight": 10,
                    "text": {
                        "es": "**Técnico Superior en Desarrollo de Aplicaciones Informáticas** — *Centro de Estudios Superiores Caixa Galicia (2005)* · **Nota media: 8,0 / 10**",
                        "en": "**Higher Technician Degree in Computer Applications Development** — *Centro de Estudios Superiores Caixa Galicia (2005)* · **GPA: 8.0 / 10**"
                    }
                }
            },
            {
                "id": "2",
                "institution": "Universidade da Coruña (UDC)",
                "area": {
                    "es": "Ingeniería Técnica en Informática de Gestión",
                    "en": "Technical Engineering in Management Informatics"
                },
                "studyType": {
                    "es": "Estudios universitarios cursados",
                    "en": "University Coursework"
                },
                "startDate": "",
                "endDate": "",
                "score": "",
                "default": {
                    "visible": true,
                    "compact": true,
                    "weight": 20,
                    "text": {
                        "es": "**Ingeniería Técnica en Informática de Gestión** — *Universidade da Coruña* · *Estudios universitarios cursados*",
                        "en": "**Technical Engineering in Management Informatics** — *Universidade da Coruña* · *University coursework*"
                    }
                }
            }
        ],
        "certifications": {
            "headerId": "certHeader",
            "header": {
                "es": "**Certificaciones en Ingeniería de Software** *(100% en examen final)*:",
                "en": "**Software Engineering Certifications** *(100% Final Exam Score)*:"
            },
            "items": [
                {
                    "id": "cert1",
                    "tags": [
                        "php",
                        "sql"
                    ],
                    "default": {
                        "visible": true,
                        "compact": true,
                        "weight": 10,
                        "text": {
                            "es": "**Máster en PHP, SQL y POO** — *Feb 2021*",
                            "en": "**Master in PHP, SQL and OOP** — *Feb 2021*"
                        }
                    },
                    "profiles": {
                        "hosteleria": {
                            "compact": false
                        }
                    }
                },
                {
                    "id": "cert2",
                    "tags": [
                        "javascript",
                        "typescript"
                    ],
                    "default": {
                        "visible": true,
                        "compact": true,
                        "weight": 20,
                        "text": {
                            "es": "**jQuery: De cero a avanzado** — *Ene 2021*",
                            "en": "**jQuery: From Zero to Advanced** — *Jan 2021*"
                        }
                    },
                    "profiles": {
                        "hosteleria": {
                            "compact": false
                        }
                    }
                },
                {
                    "id": "cert3",
                    "tags": [
                        "node",
                        "typescript"
                    ],
                    "default": {
                        "visible": true,
                        "compact": true,
                        "weight": 30,
                        "text": {
                            "es": "**Node.js: De cero a experto** — *Oct 2020*",
                            "en": "**Node.js: From Zero to Expert** — *Oct 2020*"
                        }
                    },
                    "profiles": {
                        "hosteleria": {
                            "compact": false
                        }
                    }
                },
                {
                    "id": "cert4",
                    "tags": [
                        "angular",
                        "typescript"
                    ],
                    "default": {
                        "visible": true,
                        "compact": true,
                        "weight": 40,
                        "text": {
                            "es": "**Angular y Angular Avanzado** — *Jun – Ago 2020*",
                            "en": "**Angular & Advanced Angular** — *Jun – Aug 2020*"
                        }
                    },
                    "profiles": {
                        "hosteleria": {
                            "compact": false
                        }
                    }
                }
            ]
        },
        "management": {
            "headerId": "mgmtHeader",
            "header": {
                "es": "**Gestión y Liderazgo:**",
                "en": "**Management & Leadership Training:**"
            },
            "sublistClass": "edu-sublist-grid",
            "items": [
                {
                    "id": "mgmt2",
                    "default": {
                        "visible": true,
                        "compact": true,
                        "weight": 10,
                        "text": {
                            "es": "**Business Leadership Course (BLP CPLR)** — *Hamburger University, Londres (Abr 2015)*",
                            "en": "**Business Leadership Course (BLP CPLR)** — *Hamburger University, London (Apr 2015)*"
                        }
                    }
                },
                {
                    "id": "mgmt1",
                    "default": {
                        "visible": true,
                        "compact": true,
                        "weight": 20,
                        "text": {
                            "es": "**Formación interna en dirección de turnos, formación de equipos y prácticas de gestión** — *(2010–2014)*",
                            "en": "**Internal Management, Shift Control & Team Leadership Training** — *(2010 – 2014)*"
                        }
                    }
                },
                {
                    "id": "mgmt6",
                    "default": {
                        "visible": true,
                        "compact": false,
                        "weight": 30,
                        "text": {
                            "es": "**Curso Básico de Prevención de Riesgos Laborales (50h)** — *Mugatra (Nov 2013)*",
                            "en": "**Occupational Risk Prevention Basic Course (50h)** — *Mugatra (Nov 2013)*"
                        }
                    },
                    "profiles": {
                        "hosteleria": {
                            "compact": true
                        }
                    }
                }
            ]
        },
        "tutoring": {
            "id": "tutoring",
            "default": {
                "visible": true,
                "compact": false,
                "weight": 10,
                "text": {
                    "es": "**Clases Particulares STEM:** Clases particulares y en grupos reducidos de Ciencias para secundaria y bachillerato.",
                    "en": "**STEM Tutoring:** Private and small-group Science tutoring for secondary and high school students."
                }
            }
        }
    },
    "languages": [
        {
            "id": "es",
            "name": {
                "es": "Español",
                "en": "Spanish"
            },
            "level": {
                "es": "Nativo",
                "en": "Native"
            },
            "cefr": "Nativo"
        },
        {
            "id": "gl",
            "name": {
                "es": "Gallego",
                "en": "Galician"
            },
            "level": {
                "es": "Nativo",
                "en": "Native"
            },
            "cefr": "Nativo"
        },
        {
            "id": "en",
            "name": {
                "es": "Inglés",
                "en": "English"
            },
            "level": {
                "es": "Avanzado (Uso profesional)",
                "en": "Advanced (Professional Working Proficiency)"
            },
            "cefr": "Avanzado"
        }
    ],
    "closing": {
        "availability": {
            "es": "Disponibilidad: Remoto (España e Internacional)",
            "en": "Remote Availability (Spain & International)"
        },
        "references": {
            "es": "Cartas de Recomendación Disponibles (TALKK y Najoka, S.L.)",
            "en": "Recommendation Letters Available (TALKK & Najoka, S.L.)"
        },
        "webLabel": {
            "es": "CV Web Interactivo:",
            "en": "Interactive Web CV:"
        },
        "webUrl": "https://barjad-cloud.github.io/resume/",
        "webDisplay": "barjad-cloud.github.io/resume"
    }
};

  const I18N_COMUN = {
    "drawer.whatsappBtn": "WhatsApp",
    "drawer.emailLink": "Email",
    "drawer.linkedinLink": "LinkedIn",
    "drawer.githubLink": "GitHub",
    "header.githubText": "GitHub",
    "drawer.themeSystem": "Auto",
    "drawer.scaleSm": "A-",
    "drawer.scaleMd": "A",
    "drawer.scaleLg": "A+",
    "drawer.jsonResumeBtn": "JSON Resume"
};

  const DICCIONARIO = {
    en: {
      text: {
        "drawer.whatsappBtn": "WhatsApp",
        "drawer.emailLink": "Email",
        "drawer.linkedinLink": "LinkedIn",
        "drawer.githubLink": "GitHub",
        "header.githubText": "GitHub",
        "drawer.themeSystem": "Auto",
        "drawer.scaleSm": "A-",
        "drawer.scaleMd": "A",
        "drawer.scaleLg": "A+",
        "drawer.jsonResumeBtn": "JSON Resume",
        "skip.content": "Skip to resume content",
        "drawer.title": "Resume Controls",
        "drawer.subtitle": "Web & Print-Ready",
        "drawer.openBtn": "Menu",
        "drawer.openAria": "Open navigation and controls panel",
        "drawer.closeAria": "Collapse navigation and controls panel",
        "drawer.langLabel": "Language",
        "drawer.variantLabel": "Profile",
        "drawer.navLabel": "Sections",
        "drawer.navAria": "Resume sections index",
        "drawer.collapseAll": "Collapse all",
        "drawer.expandAll": "Expand all",
        "drawer.clearStack": "Clear",
        "drawer.appearanceLabel": "View & Appearance",
        "drawer.contactLabel": "Direct Contact",
        "drawer.copyEmailBtn": "Copy Email",
        "drawer.copyPhoneBtn": "Copy Phone",
        "drawer.copiedShort": "Copied",
        "drawer.linkCopiedShort": "Link copied",
        "drawer.vcardBtn": "Save Contact (.vcf)",
        "drawer.actionsLabel": "Document",
        "drawer.downloadPdfBtn": "Download PDF",
        "drawer.printBtn": "Print",
        "drawer.shareBtn": "Share",
        "drawer.installAppBtn": "Install App / PWA",
        "drawer.installAppAria": "Install resume as standalone web application",
        "drawer.themeLabel": "Theme",
        "drawer.themeLight": "Light",
        "drawer.themeDark": "Dark",
        "drawer.themeDaniel": "Favourite",
        "drawer.densityLabel": "View Density",
        "drawer.densityFull": "Full",
        "drawer.densityCompact": "Compact",
        "drawer.stackLabel": "Highlight Stack",
        "drawer.stackAll": "All",
        "drawer.stackLeadership": "Leadership",
        "contact.whatsappMsg": "Hi, I saw your online resume and would like to get in touch regarding a role or project.",
        "contact.emailSubject": "Contact regarding your Resume",
        "contact.smsBtn": "SMS",
        "contact.smsAria": "Send direct SMS",
        "contact.smsBody": "Hi, I reviewed your interactive resume and would like to connect.",
        "contact.callBtn": "Call",
        "contact.callAria": "Call phone number",
        "contact.waBody": "Hi, I reviewed your interactive resume and would like to connect.",
        "kpi.counterLabel": "KPIs found",
        "toast.smsOpened": "Opening SMS app...",
        "toast.callOpened": "Starting phone call...",
        "toast.emailCopied": "Email copied to clipboard",
        "toast.phoneCopied": "Phone number copied to clipboard",
        "toast.linkCopied": "Resume link copied to clipboard",
        "toast.copyError": "Could not copy automatically",
        "toast.vcardDownloaded": "Contact card (.vcf) downloaded",
        "toast.shared": "Resume link shared",
        "toast.installIos": "In Safari, tap Share ⎋ and choose 'Add to Home Screen' ⊞.",
        "toast.installFileProtocol": "To install as an app, open via http/https (e.g. GitHub Pages or localhost). Chrome blocks installing local file:// URLs.",
        "toast.installDesktopChrome": "In desktop Chrome, click the ⊕ icon in the address bar or Menu (⋮) > 'Install DBC Resume...'",
        "toast.appInstalled": "App is already installed and running standalone.",
        "shell.toggleAria": "Toggle section visibility",
        "shell.filterPrefix": "Highlighting stack:",
        "shell.clearFilter": "Clear filter",
        "shell.matchSingular": "match",
        "shell.matchPlural": "matches",
        "shell.backToTop": "Back to top",
        "shell.backToTopAria": "Scroll back to top of resume",
        "preview.barAria": "A4 print preview controls",
        "preview.badge": "A4 Print Preview",
        "preview.pageWord": "Page",
        "preview.pagesSingular": "page",
        "preview.pagesPlural": "pages",
        "preview.keepSections": "Keep sections together",
        "preview.keepSectionsAria": "Avoid splitting sections across pages when possible",
        "preview.downloadBtn": "Download PDF",
        "preview.printBtn": "Print",
        "preview.exitBtn": "Back to normal view",
        "preview.exitAria": "Exit print preview and return to normal view",
        "header.linkedinText": "LinkedIn Profile",
        "header.photoAlt": "Profile portrait",
        "header.qrAlt": "LinkedIn QR Code",
        "header.qrAria": "Open direct contact & LinkedIn QR code",
        "drawer.scaleLabel": "Text Size",
        "drawer.scaleSmTitle": "Compact text (0.94x)",
        "drawer.scaleMdTitle": "Default text (1.00x)",
        "drawer.scaleLgTitle": "Large text (1.08x)",
        "drawer.qrBtn": "Show QR Code",
        "contactModal.title": "Direct Contact",
        "contactModal.subtitle": "Let's connect! Reach out via your preferred channel:",
        "qr.title": "LinkedIn Profile QR",
        "qr.desc": "Scan with your smartphone camera to connect immediately.",
        "qr.closeBtn": "Close",
        "qr.closeAria": "Close QR code modal",
        "drawer.exportLabel": "Export Formats",
        "drawer.jsonResumeAria": "Download resume in standard JSON Resume v1.0 format",
        "drawer.markdownBtn": "Copy Markdown",
        "drawer.markdownAria": "Copy full resume in clean ATS Markdown format",
        "toast.markdownCopied": "Resume copied to clipboard in ATS Markdown format",
        "toast.jsonDownloaded": "JSON Resume v1.0 file downloaded",
        "drawer.searchCmd": "Quick Search",
        "rail.searchCmd": "Search…",
        "rail.searchCmdAria": "Open command palette",
        "rail.highlightMetrics": "Highlight KPIs",
        "palette.title": "Command Palette",
        "palette.placeholder": "Type a section, stack skill, action, theme or language...",
        "palette.noResults": "No matching commands found",
        "palette.closeAria": "Close command palette",
        "palette.resultsAria": "Command suggestions",
        "palette.tipNav": "to navigate",
        "palette.tipSel": "to select",
        "palette.tipEsc": "to exit",
        "palette.badgeSection": "Section",
        "palette.badgeStack": "Stack",
        "palette.badgeTheme": "Theme",
        "palette.badgeLang": "Language",
        "palette.badgeVariant": "Profile",
        "palette.badgeExport": "Export",
        "palette.inputLabel": "Search commands, sections, skills and actions",
        "palette.badgeAction": "Action",
        "palette.catSections": "Sections",
        "palette.catStack": "Technical Stack",
        "palette.catActions": "Actions & Exports",
        "palette.catPreferences": "Preferences",
        "palette.actionAvatar": "View Journey (Avatar)",
        "drawer.adventureLabel": "Journey Avatar",
        "drawer.adventureOn": "On",
        "drawer.adventureOff": "Off",
        "drawer.achievementBadge": "100% Explored! Ready to Hire",
        "avatar.completeTitle": "Mission Accomplished!",
        "avatar.completeDesc": "Ready to build something great together?",
        "avatar.completeCta": "Contact Me!",
        "avatar.completeHint": "Click to get in touch",
        "avatar.easterEgg": "Keep exploring this journey!\nReady for new feats.",
        "stack.thDomain": "Technical Domain",
        "stack.thSkills": "Core Technologies & Frameworks",
        "stack.badgeExcel": "Expert Excel (Macros / VBA)",
        "meta.title": "Daniel Barja Centeno - Functional Analyst & Implementation Consultant",
        "header.subtitle": "Functional Analyst & Software Implementation Consultant",
        "header.location": "A Coruña, Galicia, Spain",
        "header.availability": "Availability: Remote (Spain & International)",
        "header.endorsement": "2 Formal Recommendation Letters Available (Software Engineering & Management)",
        "drawer.updatedLabel": "Updated Dec 2026",
        "variant.all": "All",
        "variant.implantacion": "Analyst / Implementation",
        "variant.fullstack": "Full-Stack Developer",
        "variant.hosteleria": "Restaurant Operations",
        "sec.profile": "Professional Summary",
        "avatar.speechProfile": "Hi! Welcome to my\nprofessional journey.",
        "sec.highlights": "Key Highlights",
        "avatar.speechHighlights": "Verified impact across\nsoftware and operations.",
        "sec.experience": "Professional Experience",
        "avatar.speechExperience": "Experience tailored to\neach target profile.",
        "avatar.speechExperience2": "Continuous evolution:\nfrom analysis to delivery.",
        "sec.stack": "Technical Stack & Competencies",
        "avatar.speechStack": "Technologies, SQL and\nfunctional analysis.",
        "sec.projects": "Featured Projects",
        "avatar.speechProjects": "From business rules to\nreliable systems.",
        "sec.education": "Education & Certifications",
        "avatar.speechEducation": "DAI 8.0/10, UDC &\ncontinuous learning.",
        "sec.languages": "Languages",
        "avatar.speechLanguages": "Native Spanish & Galician,\nProfessional English.",
        "stack.noMatches": "No entries found in this section matching stack: ",
        "stack.resetFilter": "Reset filter"
},
      rich: {},
    },
    es: {
      text: {
        "drawer.whatsappBtn": "WhatsApp",
        "drawer.emailLink": "Email",
        "drawer.linkedinLink": "LinkedIn",
        "drawer.githubLink": "GitHub",
        "header.githubText": "GitHub",
        "drawer.themeSystem": "Auto",
        "drawer.scaleSm": "A-",
        "drawer.scaleMd": "A",
        "drawer.scaleLg": "A+",
        "drawer.jsonResumeBtn": "JSON Resume",
        "skip.content": "Saltar al contenido del currículum",
        "drawer.title": "Panel del CV",
        "drawer.subtitle": "Web e Impresión A4",
        "drawer.openBtn": "Menú",
        "drawer.openAria": "Abrir panel de navegación y controles",
        "drawer.closeAria": "Plegar panel de navegación y controles",
        "drawer.langLabel": "Idioma",
        "drawer.variantLabel": "Perfil",
        "drawer.navLabel": "Secciones",
        "drawer.navAria": "Índice de secciones del currículum",
        "drawer.collapseAll": "Plegar todo",
        "drawer.expandAll": "Expandir todo",
        "drawer.clearStack": "Limpiar",
        "drawer.appearanceLabel": "Vista y Apariencia",
        "drawer.contactLabel": "Contacto Directo",
        "drawer.copyEmailBtn": "Copiar Email",
        "drawer.copyPhoneBtn": "Copiar Tel.",
        "drawer.copiedShort": "Copiado",
        "drawer.linkCopiedShort": "Enlace copiado",
        "drawer.vcardBtn": "Guardar Contacto (.vcf)",
        "drawer.actionsLabel": "Documento",
        "drawer.downloadPdfBtn": "Descargar PDF",
        "drawer.printBtn": "Imprimir",
        "drawer.shareBtn": "Compartir",
        "drawer.installAppBtn": "Instalar App / PWA",
        "drawer.installAppAria": "Instalar currículum como aplicación web independiente",
        "drawer.themeLabel": "Tema",
        "drawer.themeLight": "Claro",
        "drawer.themeDark": "Oscuro",
        "drawer.themeDaniel": "Favorito",
        "drawer.densityLabel": "Densidad",
        "drawer.densityFull": "Completa",
        "drawer.densityCompact": "Compacta",
        "drawer.stackLabel": "Resaltar Stack",
        "drawer.stackAll": "Todo",
        "drawer.stackLeadership": "Liderazgo",
        "contact.whatsappMsg": "Hola, he visto tu currículum online y me gustaría hablar sobre una oportunidad.",
        "contact.emailSubject": "Contacto sobre tu Currículum",
        "contact.smsBtn": "SMS",
        "contact.smsAria": "Enviar SMS directo",
        "contact.smsBody": "Hola, he revisado tu currículum interactivo y me gustaría contactar.",
        "contact.callBtn": "Llamar",
        "contact.callAria": "Llamar por teléfono",
        "contact.waBody": "Hola, he revisado tu currículum interactivo y me gustaría contactar.",
        "kpi.counterLabel": "KPIs encontrados",
        "toast.smsOpened": "Abriendo aplicación de SMS...",
        "toast.callOpened": "Iniciando llamada telefónica...",
        "toast.emailCopied": "Correo copiado al portapapeles",
        "toast.phoneCopied": "Teléfono copiado al portapapeles",
        "toast.linkCopied": "Enlace del CV copiado al portapapeles",
        "toast.copyError": "No se pudo copiar automáticamente",
        "toast.vcardDownloaded": "Tarjeta de contacto (.vcf) descargada",
        "toast.shared": "Enlace compartido",
        "toast.installIos": "En Safari, pulsa Compartir ⎋ y selecciona 'Añadir a pantalla de inicio' ⊞.",
        "toast.installFileProtocol": "Para instalar como app, abre el CV desde http/https (ej. GitHub Pages o localhost). Chrome bloquea instalar desde file://.",
        "toast.installDesktopChrome": "En Chrome de escritorio, pulsa el icono ⊕ en la barra de direcciones o Menú (⋮) > 'Instalar DBC Resume...'",
        "toast.appInstalled": "La app ya está instalada en modo independiente.",
        "shell.toggleAria": "Plegar o expandir sección",
        "shell.filterPrefix": "Resaltando stack:",
        "shell.clearFilter": "Limpiar filtro",
        "shell.matchSingular": "coincidencia",
        "shell.matchPlural": "coincidencias",
        "shell.backToTop": "Volver arriba",
        "shell.backToTopAria": "Volver al inicio del currículum",
        "preview.barAria": "Controles de vista previa de impresión A4",
        "preview.badge": "Vista previa A4",
        "preview.pageWord": "Página",
        "preview.pagesSingular": "página",
        "preview.pagesPlural": "páginas",
        "preview.keepSections": "No cortar secciones",
        "preview.keepSectionsAria": "Evitar dividir secciones entre páginas cuando quepan enteras",
        "preview.downloadBtn": "Descargar PDF",
        "preview.printBtn": "Imprimir",
        "preview.exitBtn": "Volver a la vista normal",
        "preview.exitAria": "Salir de la vista previa y volver a la vista normal",
        "header.linkedinText": "Perfil de LinkedIn",
        "header.photoAlt": "Fotografía de perfil",
        "header.qrAlt": "Código QR de LinkedIn",
        "header.qrAria": "Abrir modal de contacto directo y código QR",
        "drawer.scaleLabel": "Tamaño de Texto",
        "drawer.scaleSmTitle": "Texto compacto (0.94x)",
        "drawer.scaleMdTitle": "Texto normal (1.00x)",
        "drawer.scaleLgTitle": "Texto grande (1.08x)",
        "drawer.qrBtn": "Ver Código QR",
        "contactModal.title": "Contacto Directo",
        "contactModal.subtitle": "¡Conectemos! Contacta a través de tu canal preferido:",
        "qr.title": "Código QR · Perfil LinkedIn",
        "qr.desc": "Escanea con la cámara de tu móvil para acceder al perfil directo.",
        "qr.closeBtn": "Cerrar",
        "qr.closeAria": "Cerrar modal de código QR",
        "drawer.exportLabel": "Exportar",
        "drawer.jsonResumeAria": "Descargar CV en formato estándar JSON Resume v1.0",
        "drawer.markdownBtn": "Copiar Markdown",
        "drawer.markdownAria": "Copiar currículum completo en Markdown ATS limpio",
        "toast.markdownCopied": "Currículum copiado al portapapeles en formato Markdown ATS",
        "toast.jsonDownloaded": "Archivo JSON Resume v1.0 descargado",
        "drawer.searchCmd": "Búsqueda Rápida",
        "rail.searchCmd": "Buscar…",
        "rail.searchCmdAria": "Abrir paleta de comandos",
        "rail.highlightMetrics": "Destacar Métricas",
        "palette.title": "Paleta de Comandos",
        "palette.placeholder": "Escribe una sección, stack, acción, tema o idioma...",
        "palette.noResults": "No se encontraron comandos coincidentes",
        "palette.closeAria": "Cerrar paleta de comandos",
        "palette.resultsAria": "Sugerencias de comandos",
        "palette.tipNav": "navegar",
        "palette.tipSel": "seleccionar",
        "palette.tipEsc": "cerrar",
        "palette.badgeSection": "Sección",
        "palette.badgeStack": "Stack",
        "palette.badgeTheme": "Tema",
        "palette.badgeLang": "Idioma",
        "palette.badgeVariant": "Perfil",
        "palette.badgeExport": "Exportar",
        "palette.inputLabel": "Buscar comandos, secciones, habilidades y acciones",
        "palette.badgeAction": "Acción",
        "palette.catSections": "Secciones",
        "palette.catStack": "Stack Técnico",
        "palette.catActions": "Acciones y Exportación",
        "palette.catPreferences": "Preferencias",
        "palette.actionAvatar": "Ver recorrido (Avatar)",
        "drawer.adventureLabel": "Modo Aventura (Avatar)",
        "drawer.adventureOn": "On",
        "drawer.adventureOff": "Off",
        "drawer.achievementBadge": "¡100% Explorado! Listo para contratar",
        "avatar.completeTitle": "¡Misión Cumplida!",
        "avatar.completeDesc": "¿Construimos el próximo gran hito juntos?",
        "avatar.completeCta": "¡Contáctame!",
        "avatar.completeHint": "Haz clic para contactar",
        "avatar.easterEgg": "¡Sigue explorando el viaje!\nListo para nuevos retos.",
        "stack.thDomain": "Dominio Técnico",
        "stack.thSkills": "Tecnologías y Competencias",
        "stack.badgeExcel": "Excel Experto (Macros / VBA)",
        "meta.title": "Daniel Barja Centeno - Analista Funcional y Consultor de Implantación",
        "header.subtitle": "Analista Funcional y Consultor de Implantación de Software",
        "header.location": "A Coruña, Galicia, España",
        "header.availability": "Disponibilidad: Remoto (España e Internacional)",
        "header.endorsement": "2 Cartas Formales de Recomendación Disponibles (Desarrollo de Software y Gestión)",
        "drawer.updatedLabel": "Actualizado Dic 2026",
        "variant.all": "Todo",
        "variant.implantacion": "Analista / Implantación",
        "variant.fullstack": "Desarrollador Full-Stack",
        "variant.hosteleria": "Restauración y Operaciones",
        "sec.profile": "Resumen Profesional",
        "avatar.speechProfile": "¡Hola! Bienvenido a mi\ntrayectoria profesional.",
        "sec.highlights": "Logros Clave",
        "avatar.speechHighlights": "Impacto verificado en\nsoftware y operaciones.",
        "sec.experience": "Experiencia Profesional",
        "avatar.speechExperience": "Experiencia adaptada a\ncada perfil de destino.",
        "avatar.speechExperience2": "Evolución continua:\ndel análisis a la entrega.",
        "sec.stack": "Stack Técnico y Competencias",
        "avatar.speechStack": "Tecnologías, SQL y\nanálisis funcional.",
        "sec.projects": "Proyectos Destacados",
        "avatar.speechProjects": "De reglas de negocio a\nsistemas fiables.",
        "sec.education": "Formación Académica y Certificaciones",
        "avatar.speechEducation": "DAI 8,0/10, UDC y\nformación continua.",
        "sec.languages": "Idiomas",
        "avatar.speechLanguages": "Español y gallego nativos,\ninglés profesional.",
        "stack.noMatches": "Sin coincidencias en esta sección para el stack: ",
        "stack.resetFilter": "Restablecer filtro"
},
      rich: {},
    },
  };

  globalScope.RESUME_I18N = {
    DEFAULT_LANG,
    DEFAULT_VARIANT,
    APP_META,
    SECCIONES_INDICE,
    CONFIG_CONTACTO,
    VARIANTS_META,
    CV_SSOT,
    I18N_COMUN,
    DICCIONARIO,
  };
})(window);
