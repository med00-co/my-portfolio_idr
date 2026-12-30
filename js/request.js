/* Sends the request form through your own Google Apps Script. */
// Paste your web app URL (it ends with /exec) between the quotes.
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyEZSFF-Glep3SiyAJcrHdCHCHOPLFCAggS6dGFZHHgBkJ2Rpk2agR_XFWSSAWExnkoHQ/exec';

const form = document.getElementById('request');
const status = document.getElementById('sent');
const say = (message) => { status.hidden = false; status.textContent = message; };

const readImage = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve({ name: file.name, type: file.type, data: reader.result.split(',')[1] });
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(file);
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!SCRIPT_URL) return say('The form is not connected yet. Please email mohamedidirrami@gmail.com.');
  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  say('Sending…');
  try {
    const data = Object.fromEntries(['name', 'email', '_subject', 'message', '_honey'].map((k) => [k, form.elements[k].value]));
    const file = form.elements.attachment.files[0];
    if (file) data.file = await readImage(file);
    // A plain-text body avoids a CORS preflight, which Apps Script cannot answer.
    const response = await fetch(SCRIPT_URL, { method: 'POST', body: JSON.stringify(data), signal: AbortSignal.timeout(30000) });
    if (!(await response.json()).ok) throw new Error('refused');
    form.reset();
    say('Thank you, your request was sent.');
  } catch (error) {
    say('Sending failed. Please email mohamedidirrami@gmail.com.');
  } finally {
    button.disabled = false;
  }
});
