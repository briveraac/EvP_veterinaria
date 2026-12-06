/* global describe, it, expect, spyOn, jasmine */
import { checkSchedule, downloadReport, localDate } from '../../src/features/admin/adminData.js';

describe('adminData.js', () => {
  const now = new Date(2026, 10, 25, 12, 0); // miércoles 25-11-2026 12:00

  it('rechaza fechas y horas que ya pasaron', () => {
    expect(checkSchedule('2026-11-24', '10:00', now)).toMatch(/ya pasó/);
    expect(checkSchedule('2026-11-25', '11:00', now)).toMatch(/ya pasó/);
  });

  it('rechaza los domingos', () => {
    expect(checkSchedule('2026-11-29', '11:00', now)).toMatch(/domingos/);
  });

  it('rechaza horas fuera del horario de atención', () => {
    expect(checkSchedule('2026-11-26', '08:30', now)).toMatch(/horario/); // jueves temprano
    expect(checkSchedule('2026-11-26', '19:30', now)).toMatch(/horario/); // jueves al cierre
    expect(checkSchedule('2026-11-28', '16:00', now)).toMatch(/horario/); // sábado tarde
  });

  it('acepta horarios válidos', () => {
    expect(checkSchedule('2026-11-25', '15:00', now)).toBe('');
    expect(checkSchedule('2026-11-26', '19:00', now)).toBe('');
    expect(checkSchedule('2026-11-28', '10:00', now)).toBe('');
  });

  it('genera fechas locales con mes y día de dos dígitos', () => {
    expect(localDate(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('el CSV conserva comillas, acentos y protege contra fórmulas', async () => {
    let file;
    const link = { click: jasmine.createSpy('click') };
    spyOn(document, 'createElement').and.returnValue(link);
    spyOn(URL, 'createObjectURL').and.callFake(blob => { file = blob; return 'blob:reporte'; });
    spyOn(URL, 'revokeObjectURL');

    downloadReport([{ pet: '=SUM(1;2)', species: 'Perro', owner: 'María "Paz"', service: 'Consulta general', date: '2026-11-05', time: '09:00', vet: 'Dra. Sofía Herrera', status: 'Pendiente' }]);

    const bytes = new Uint8Array(await file.arrayBuffer());
    expect([...bytes.slice(0, 3)]).toEqual([239, 187, 191]); // BOM para Excel
    const csv = await file.text();
    expect(csv).toContain('"\'=SUM(1;2)"');
    expect(csv).toContain('"María ""Paz"""');
    expect(csv).toContain('\r\n');
    expect(link.click).toHaveBeenCalled();
    expect(link.href).toBe('blob:reporte');
  });
});
