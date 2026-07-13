function VisitList({ visits, onEdit, onDelete }) {
  if (visits.length === 0) {
    return <p className="empty-state">Aún no hay registros en la bitácora.</p>;
  }

  return (
    <div className="visit-list">
      {visits.map((visit) => (
        <article className="visit-card" key={visit.id}>
          <div>
            <p className="visit-date">{new Date(visit.date).toLocaleDateString("es-CL")}</p>
            <h3>{visit.nickname}</h3>
            <p>{visit.comment}</p>
          </div>
          <div className="visit-actions">
            <button type="button" className="btn btn-small" onClick={() => onEdit(visit)}>
              Editar
            </button>
            <button type="button" className="btn btn-small btn-danger" onClick={() => onDelete(visit.id)}>
              Eliminar
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default VisitList;
