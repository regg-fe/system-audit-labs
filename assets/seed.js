// Generador local de semilla/token para labs. No envía datos a servidor.
// Perfil U3 (tier/variant/tag/CK) solo para labs canónicos; U4–U6 y el lab-u3
// legacy conservan el comando original, byte a byte.

const U3_PROFILE_LABS = new Set(['lab-u3-red', 'lab-u3-blue']);
const U3_TIERS = new Set(['base', 'guided', 'advanced']);
const U3_VARIANTS = new Set(['b1', 'b2', 'b3']);

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

// Campos de perfil son opcionales en el DOM (páginas antiguas no los tienen).
function readOptional(id) {
  const el = document.getElementById(id);
  return el ? (el.value || '').trim() : '';
}

function setOutput(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

async function buildU3Command(code, lab, image, port, seed, token) {
  const tier = readOptional('lab-tier').toLowerCase();
  const variant = readOptional('lab-variant').toLowerCase();
  const profileTag = readOptional('lab-profile-tag').toLowerCase();

  if (!U3_TIERS.has(tier)) {
    alert('Selecciona un tier válido: base, guided o advanced.');
    return null;
  }
  if (!U3_VARIANTS.has(variant)) {
    alert('Selecciona una variante válida: b1, b2 o b3.');
    return null;
  }
  if (!/^[0-9a-fA-F]{64}$/.test(profileTag)) {
    alert('Ingresa el verification_tag del docente: 64 caracteres hexadecimales.');
    return null;
  }

  // CK local en minúsculas (12 chars). El tag es un HMAC del docente; la clave
  // no vive en el navegador, por eso solo se copia del campo, nunca se calcula.
  const profileCk = (await sha256Hex(`SA-U3-PROFILE|${code}|${lab}|${tier}|${variant}`)).slice(0, 12);

  setOutput('out-tier', tier);
  setOutput('out-variant', variant);
  setOutput('out-profile-tag', profileTag);
  setOutput('out-profile-ck', profileCk);

  return `docker pull ${image}\ndocker run --rm --name ${lab}-${token.toLowerCase()} -e STUDENT_CODE=${code} -e STUDENT_SEED=${seed} -e STUDENT_TOKEN=${token} -e LAB_ID=${lab} -e LAB_TIER=${tier} -e LAB_VARIANT=${variant} -e LAB_PROFILE_TAG=${profileTag} -e LAB_PROFILE_CK=${profileCk} -p ${port}:${port} ${image}`;
}

async function generateSeed() {
  const code = (document.getElementById('student-code').value || '').trim().toUpperCase();
  const lab = document.getElementById('lab-id').value;
  const salt = document.getElementById('course-salt').value || 'SA-2026';
  const image = document.getElementById('image-ref').value;
  const port = document.getElementById('lab-port').value || '8080';
  if (!code) { alert('Ingresa tu código asignado.'); return; }

  const seed = await sha256Hex(`${code}|${lab}|${salt}`);
  const token = (await sha256Hex(`token|${seed}`)).slice(0, 8).toUpperCase();
  setOutput('out-code', code);
  setOutput('out-seed', seed);
  setOutput('out-token', token);

  let cmd;
  if (U3_PROFILE_LABS.has(lab)) {
    cmd = await buildU3Command(code, lab, image, port, seed, token);
    if (!cmd) return;
  } else {
    cmd = `docker pull ${image}\ndocker run --rm --name ${lab}-${token.toLowerCase()} -e STUDENT_CODE=${code} -e STUDENT_SEED=${seed} -e STUDENT_TOKEN=${token} -p ${port}:${port} ${image}`;
  }
  setOutput('out-cmd', cmd);
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('generate-seed');
  if (btn) btn.addEventListener('click', generateSeed);
});
