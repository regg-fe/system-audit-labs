# REPORTE — Formato del informe de la asignatura

## 1. Propósito

Unificar cómo el estudiante documenta lo observado, probado y justificado en cada laboratorio/caso. El informe debe permitir que un tercero entienda el hallazgo, lo rastree a evidencia, comprenda el riesgo y verifique la mitigación.

Responde:
1. **¿Qué encontré y cómo lo evidencio?**
2. **¿Por qué importa (impacto/riesgo)?**
3. **¿Cómo se mitiga o verifica?**

> **Regla:** sin evidencia no hay hallazgo. Cada afirmación debe rastrearse a un artefacto concreto.

## 2. Cadena de razonamiento

| # | Eslabón | Pregunta | Dónde va |
|---|---------|----------|----------|
| 1 | Solicitud/alcance | ¿Qué se pidió/revisó y qué quedó fuera? | Contexto + Anexo A |
| 2 | Evidencia | ¿Qué artefacto llegó o se observó? | Evidencia + Anexo B |
| 3 | Prueba/análisis | ¿Qué se hizo con la evidencia? | Pruebas/análisis |
| 4 | Hallazgo | ¿Qué condición se comparó contra qué criterio? | Hallazgo |
| 5 | Riesgo/impacto | ¿Qué pasa si no se corrige? | Riesgo |
| 6 | Recomendación | ¿Qué hacer y cómo verificarlo? | Recomendación |

## 3. Estructura base (todas las entregas)

| # | Apartado | Contenido mínimo |
|---|----------|------------------|
| 1 | **Contexto y alcance** | Sistema/caso, objetivo, qué se revisó y qué quedó fuera |
| 2 | **Solicitudes/alcance de información** | Qué se pidió, a quién/fuente, especificación, propósito |
| 3 | **Evidencia recibida/observada** | Qué llegó/observó, cuándo, origen, formato |
| 4 | **Pruebas y análisis** | Pasos reproducibles sobre evidencia/entorno controlado |
| 5 | **Hallazgos** | Condición, criterio, causa, efecto, evidencia |
| 6 | **Riesgo** | Impacto, probabilidad, afectados |
| 7 | **Recomendación** | Acción, responsable sugerido, verificación |
| — | **Referencias** | Normas/marcos citados |

Anexos: **A** Registro de solicitudes, **B** Matriz de trazabilidad. (No cuentan en extensión del cuerpo).

## 4. Extensión Fase 2 (labs Docker Red/Blue)

Para U3–U6 y Capstone, agregar la ficha operativa y los campos siguientes.

### 4.1 Ficha operativa

| Campo | Valor |
|-------|-------|
| Estudiante/alias |  |
| Grupo / equipo |  |
| Unidad / Lab | U3/U4/U5/U6 — Red/Blue |
| `STUDENT_CODE` | `SA-...` |
| `STUDENT_TOKEN` | token generado en `site/` |
| Perfil asignado (nivel + variante) | p. ej. `BASE-B1` / `base-b1` |
| `verification_tag` | 64 hex entregado por el docente |
| `LAB_ID` / `difficulty_tier` / `variant_profile` | marcadores resueltos por `/health` (si aplica) |
| Imagen Docker / tag | `<dockerhub-user>/sa-lab-uX:1.0` |
| Fecha / ventana |  |

Registre los marcadores (`STUDENT_CODE`, `STUDENT_TOKEN`, perfil asignado y `verification_tag`, y cuando aplique `LAB_ID`/`difficulty_tier`/`variant_profile`) **tal como los entrega el entorno o el generador central en `site/`**: transcríbalos sin calcularlos ni modificarlos. El perfil asignado por el docente ajusta la superficie o la vía indirecta de observación dentro de la misma causa y de la misma rúbrica de proceso; no identifica por sí solo la superficie bajo estudio.

### 4.2 Clasificación técnica del hallazgo

| Campo | Descripción |
|-------|-------------|
| **CWE** | Tipo de debilidad (causa). |
| **CVE** | Si aplica o se simula; indicar “N/A” o “simulado” con justificación. |
| **CAPEC** | Patrón de ataque (conceptual, controlado). |
| **CVSS** | Puntaje y vector (v3.1/v4.0) cuando aplique. |
| **EPSS** | Probabilidad estimada de explotación (cuando aplique). |
| **SSVC** | Decisión de priorización (Track/Track*/Attend/Act o equivalente usado en clase). |

### 4.3 Sección Red Team (controlada)

- **Superficie observada:** qué componente/endpoint/config/log se analizó.
- **Hipótesis y prueba:** qué se hipotetizó y cómo se verificó en el entorno controlado.
- **Evidencia de impacto:** qué demuestra el riesgo (sin incluir payloads/recetas weaponizables).
- **Cadena de razonamiento:** hecho observado → inferencia → impacto.

### 4.4 Sección Blue Team

- **Detección:** qué logs/eventos alertarían; regla simple propuesta (grep/jq/Sigma-like conceptual).
- **Contención:** acción inmediata en entorno controlado.
- **Mitigación/hardening:** cambio de config/control, parche, validación, least privilege, etc.
- **Verificación:** cómo se comprueba que la mitigación funciona.
- **Evidencia preservada:** artefactos, hashes SHA-256, bitácora de custodia.

### 4.5 Cruce normativo

Incluir solo marcos pertinentes al escenario:

| Marco | Aplicación al hallazgo |
|-------|------------------------|
| Delitos Informáticos (VE) |  |
| Infogobierno (VE) |  |
| *Habeas data* (CRBV art. 60) |  |
| Convenio de Budapest |  |
| GDPR / marco internacional |  |
| ISO 27001/27002, NIST 800-40/61, PCI DSS, OWASP | según aplique |

## 5. Solicitudes de información

Toda solicitud debe ser defendible: identificador, destinatario, objeto, especificación, formato, propósito, plazo, clasificación. Ver Anexo A.

| Solicitud débil | Solicitud defendible |
|---|---|
| “Los logs” | “Exportación de `/logs/app.log` del 2026-03-02 08:00–12:00 UTC, en texto, con timestamp, user, event, result. Propósito: PT-01”. |

## 6. Trazabilidad y custodia

Cadena mínima: `SI -> EV -> PT -> HA -> RC`.

### Anexo A — Registro de solicitudes
| ID | Destinatario/Fuente | Objeto | Especificación | Formato | Propósito | Plazo | Estado |

### Anexo B — Matriz de trazabilidad
| Evidencia | Qué es | Solicitud/Fuente | Fecha | Origen | Formato | Prueba | Hallazgo |

### Custodia (Fase 2)
- No modificar originales; trabajar sobre copia.
- Registrar hash SHA-256 de evidencia relevante.
- Anotar transformaciones (filtro, conversión, herramienta).
- Incluir `STUDENT_CODE`/`STUDENT_TOKEN` cuando el artefacto provenga del lab personalizado.

## 7. Redacción del hallazgo

| Elemento | Pregunta |
|----------|----------|
| **Condición** | ¿Qué se observó, exactamente? |
| **Criterio** | ¿Contra qué se compara? |
| **Causa** | ¿Por qué ocurre? |
| **Efecto** | ¿Qué impacto tiene? |
| **Recomendación** | ¿Qué hacer y cómo verificarlo? |

Reglas: sin adjetivos vagos; sin especular intención; una afirmación, una evidencia; criterio explícito; recomendación verificable.

## 8. Ética y límites

- Todo sobre **entornos controlados** y evidencia ficticia/anonimizada.
- **Prohibido** aplicar técnicas sobre sistemas reales o terceros sin autorización.
- El material del curso no incluye exploits funcionales ni pasos weaponizables.
- Datos personales/sensibles: no recolectar; si aparecen en escenario simulado, anonimizar y justificar tratamiento.

## 9. Formato de entrega

- **Entrega:** PDF por correo (salvo indicación distinta del docente).
- **Extensión cuerpo:** 1–2 páginas (Fase 1) o según rúbrica de unidad (Fase 2); anexos aparte.
- **Idioma:** español para explicación; inglés para código/logs/IDs/artefactos técnicos.
- **Nombres:** incluir unidad, grupo, código de estudiante/equipo en el nombre del archivo cuando el docente lo indique.

## 10. Lista de verificación

**Base**
- [ ] Alcance dice qué se revisó y qué no.
- [ ] Cada hallazgo tiene condición, criterio, causa, efecto y recomendación.
- [ ] Toda afirmación clave cita evidencia (`EV-xx`/`PT-xx`).
- [ ] No hay soluciones inventadas ni datos sensibles reales.

**Fase 2 Red/Blue**
- [ ] Incluye `STUDENT_CODE`, `STUDENT_TOKEN`, perfil asignado y `verification_tag` (y marcadores de `/health` cuando aplique), transcritos tal como los entrega el generador/docente.
- [ ] Clasifica hallazgos (CWE/CVE/CAPEC/CVSS/EPSS/SSVC) cuando aplique.
- [ ] Red: impacto evidenciado en entorno controlado, sin receta weaponizable.
- [ ] Blue: detección, mitigación, verificación y evidencia preservada.
- [ ] Incluye hashes/custodia de artefactos relevantes.
- [ ] Cruce normativo VE + internacional pertinente.