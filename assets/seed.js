// Generador local de semilla/token para labs. No envía datos a servidor.
async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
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
  document.getElementById('out-code').textContent = code;
  document.getElementById('out-seed').textContent = seed;
  document.getElementById('out-token').textContent = token;
  const cmd = `docker pull ${image}\ndocker run --rm --name ${lab}-${token.toLowerCase()} -e STUDENT_CODE=${code} -e STUDENT_SEED=${seed} -e STUDENT_TOKEN=${token} -p ${port}:${port} ${image}`;
  document.getElementById('out-cmd').textContent = cmd;
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('generate-seed');
  if (btn) btn.addEventListener('click', generateSeed);
});