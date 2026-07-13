function VisitForm({ formData, errors, editingId, onChange, onSubmit, onCancel }) {
  return (
    <form className="contact-form visit-form" onSubmit={onSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="visit-date">Fecha de visita</label>
        <input
          id="visit-date"
          name="date"
          type="date"
          value={formData.date}
          onChange={onChange}
          aria-describedby="error-date"
        />
        <p id="error-date" className="error" aria-live="polite">{errors.date}</p>
      </div>

      <div className="form-group">
        <label htmlFor="visit-nickname">Nickname</label>
        <input
          id="visit-nickname"
          name="nickname"
          type="text"
          value={formData.nickname}
          onChange={onChange}
          placeholder="Ej: gamer_iqq"
          aria-describedby="error-nickname"
        />
        <p id="error-nickname" className="error" aria-live="polite">{errors.nickname}</p>
      </div>

      <div className="form-group">
        <label htmlFor="visit-comment">Comentario</label>
        <textarea
          id="visit-comment"
          name="comment"
          rows="4"
          value={formData.comment}
          onChange={onChange}
          placeholder="Cuéntanos qué te pareció la tienda"
          aria-describedby="error-comment"
        />
        <p id="error-comment" className="error" aria-live="polite">{errors.comment}</p>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingId ? "Guardar cambios" : "Agregar visita"}
        </button>
        {editingId && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancelar edición
          </button>
        )}
      </div>
    </form>
  );
}

export default VisitForm;
