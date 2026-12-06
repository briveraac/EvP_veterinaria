/* global describe, it, expect, beforeEach, afterAll */
import { getSession, getToken, readToken, saveSession } from '../../src/features/auth/session.js';

// Arma un JWT de prueba (la firma no importa aquí: la revisa el backend).
function fakeToken(minutes) {
  const payload = { sub: 'brun.rivera@duocuc.cl', rol: 'Administrador', nombre: 'Bruno Muñoz', exp: Math.floor(Date.now() / 1000) + minutes * 60 };
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  const base64 = btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return 'eyJhbGciOiJIUzI1NiJ9.' + base64 + '.firma';
}

const admin = { id: 1, name: 'Bruno Rivera', email: 'brun.rivera@duocuc.cl', role: 'Administrador', active: true };

describe('session.js', () => {
  beforeEach(() => sessionStorage.clear());
  afterAll(() => sessionStorage.clear());

  it('lee el payload del token, incluso con acentos', () => {
    const data = readToken(fakeToken(60));
    expect(data.rol).toBe('Administrador');
    expect(data.nombre).toBe('Bruno Muñoz');
  });

  it('guarda la sesión y la recupera al volver a leer (como al recargar)', () => {
    const token = fakeToken(60);
    saveSession(token, admin);
    expect(getSession()).toEqual(admin);
    expect(getToken()).toBe(token);
  });

  it('la sesión vence junto con el token', () => {
    saveSession(fakeToken(-1), admin);
    expect(getSession()).toBeNull();
    expect(getToken()).toBeNull();
  });

  it('rechaza sesiones dañadas', () => {
    sessionStorage.setItem('san-marcos-session', 'no es JSON');
    expect(getSession()).toBeNull();
    sessionStorage.setItem('san-marcos-session', '{"user":{"id":1}}');
    expect(getSession()).toBeNull();
  });

  it('sin sesión no hay token', () => {
    expect(getToken()).toBeNull();
  });
});
