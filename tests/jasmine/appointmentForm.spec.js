/* global describe, it, expect, beforeEach, afterEach */
import { initAppointmentForm } from '../../src/features/site/appointmentForm.js';
import { localDate } from '../../src/features/admin/adminData.js';

// Arma en el DOM el mismo formulario que muestra AppointmentForm.jsx.
function buildForm() {
  const host = document.createElement('div');
  host.innerHTML = `
    <form id="appointmentForm" novalidate>
      <div class="form-field"><label for="ownerName">Nombre completo</label><input type="text" id="ownerName"></div>
      <div class="form-field"><label for="ownerEmail">Correo electrónico</label><input type="email" id="ownerEmail"></div>
      <div class="form-field"><label for="ownerPhone">Teléfono</label><input type="tel" id="ownerPhone"></div>
      <div class="form-field"><label for="petSpecies">Especie</label><input type="text" id="petSpecies"></div>
      <div class="form-field"><label for="preferredDate">Fecha</label><input type="date" id="preferredDate"></div>
      <div class="form-field"><label for="reason">Motivo</label><textarea id="reason"></textarea></div>
      <button type="submit">Enviar</button>
      <p id="formStatus"></p>
    </form>`;
  document.body.appendChild(host);
  return host;
}

function fill(values) {
  for (const [id, value] of Object.entries(values)) {
    document.getElementById(id).value = value;
  }
}

function blur(id) {
  document.getElementById(id).dispatchEvent(new Event('blur'));
}

function errorOf(id) {
  return document.getElementById(id).closest('.form-field').querySelector('.field-error').textContent;
}

function submit() {
  document.getElementById('appointmentForm').dispatchEvent(new Event('submit', { cancelable: true }));
}

describe('appointmentForm.js (validación y DOM)', () => {
  let host;
  let cleanup;

  beforeEach(() => {
    host = buildForm();
    cleanup = initAppointmentForm();
  });

  afterEach(() => {
    cleanup();
    host.remove();
  });

  it('marca error si el nombre tiene números', () => {
    fill({ ownerName: 'Ana123' });
    blur('ownerName');
    expect(errorOf('ownerName')).toContain('nombre completo');
    expect(document.getElementById('ownerName').getAttribute('aria-invalid')).toBe('true');
  });

  it('marca error si el correo no es válido', () => {
    fill({ ownerEmail: 'correo-malo' });
    blur('ownerEmail');
    expect(errorOf('ownerEmail')).toContain('correo electrónico válido');
  });

  it('marca error si el teléfono es muy corto', () => {
    fill({ ownerPhone: '123' });
    blur('ownerPhone');
    expect(errorOf('ownerPhone')).toContain('teléfono válido');
  });

  it('solo acepta Perro, Gato, Conejo o Ave', () => {
    fill({ petSpecies: 'Dragón' });
    blur('petSpecies');
    expect(errorOf('petSpecies')).toContain('Perro, Gato, Conejo o Ave');
    fill({ petSpecies: 'gato' });
    blur('petSpecies');
    expect(errorOf('petSpecies')).toBe('');
  });

  it('bloquea el envío con campos vacíos y avisa en el estado general', () => {
    submit();
    const status = document.getElementById('formStatus');
    expect(status.textContent).toContain('Revisa los campos');
    expect(status.classList.contains('form-status--error')).toBe(true);
    expect(document.getElementById('ownerName').closest('.form-field').classList.contains('has-error')).toBe(true);
  });

  it('con datos válidos muestra el mensaje de éxito y limpia los errores', () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    fill({
      ownerName: 'María Soto',
      ownerEmail: 'maria@correo.cl',
      ownerPhone: '912345678',
      petSpecies: 'Perro',
      preferredDate: localDate(tomorrow),
      reason: 'Mi perro tiene tos hace dos días'
    });
    submit();
    const status = document.getElementById('formStatus');
    expect(status.textContent).toContain('validado');
    expect(status.classList.contains('form-status--success')).toBe(true);
    expect(errorOf('ownerName')).toBe('');
  });
});
