import { getSession } from '../auth/session';
import { localDate } from '../admin/adminData';
function AppointmentForm() {
  const user = getSession();
  return <form className="contact__form" id="appointmentForm" noValidate>
    <h3>Solicita tu hora</h3>
    <div className="form-field">
      <label className="form-label" htmlFor="ownerName">Nombre completo</label>
      <input className="form-control" type="text" id="ownerName" name="ownerName" autoComplete="name" defaultValue={user?.name || ''} required />
    </div>
    <div className="form-field">
      <label className="form-label" htmlFor="ownerEmail">Correo electrónico</label>
      <input className="form-control" type="email" id="ownerEmail" name="ownerEmail" autoComplete="email" defaultValue={user?.email || ''} required />
    </div>
    <div className="form-field">
      <label className="form-label" htmlFor="ownerPhone">Teléfono</label>
      <input className="form-control" type="tel" id="ownerPhone" name="ownerPhone" autoComplete="tel" required />
    </div>
    <div className="form-field">
      <label className="form-label" htmlFor="petSpecies">Especie de tu mascota</label>
      <input className="form-control" type="text" id="petSpecies" name="petSpecies" list="petSpeciesOptions" autoComplete="off" required />
      <datalist id="petSpeciesOptions">
        <option value="Perro" />
        <option value="Gato" />
        <option value="Conejo" />
        <option value="Ave" />
      </datalist>
    </div>
    <div className="form-field">
      <label className="form-label" htmlFor="preferredDate">Fecha preferida</label>
      <input className="form-control" type="date" id="preferredDate" name="preferredDate" min={localDate()} required />
    </div>
    <div className="form-field">
      <label className="form-label" htmlFor="reason">Motivo de la consulta</label>
      <textarea className="form-control" id="reason" name="reason" rows="3" required></textarea>
    </div>
    <button type="submit" className="btn btn--primary">
            Enviar solicitud
          </button>
    <p className="form-status" id="formStatus" role="status" aria-live="polite"></p>
  </form>;
}
export default AppointmentForm;
