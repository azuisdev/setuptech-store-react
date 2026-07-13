import { useEffect, useState } from "react";
import VisitForm from "./VisitForm.jsx";
import VisitList from "./VisitList.jsx";

const STORAGE_KEY = "setuptech-visitas";
const emptyForm = {
  date: "",
  nickname: "",
  comment: ""
};

function validarVisita(formData) {
  const errors = {};

  if (!formData.date) {
    errors.date = "La fecha de visita es obligatoria.";
  }

  if (formData.nickname.trim().length < 3) {
    errors.nickname = "El nickname debe tener al menos 3 caracteres.";
  }

  if (formData.comment.trim().length < 5) {
    errors.comment = "El comentario debe tener al menos 5 caracteres.";
  }

  return errors;
}

function VisitLog() {
  const [visits, setVisits] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(visits));
  }, [visits]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    setSuccessMessage("");
  }

  function resetForm() {
    setFormData(emptyForm);
    setErrors({});
    setEditingId(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validarVisita(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSuccessMessage("");
      return;
    }

    const cleanVisit = {
      id: editingId || crypto.randomUUID(),
      date: formData.date,
      nickname: formData.nickname.trim(),
      comment: formData.comment.trim()
    };

    if (editingId) {
      setVisits(visits.map((visit) => (visit.id === editingId ? cleanVisit : visit)));
      setSuccessMessage("Registro actualizado correctamente.");
    } else {
      setVisits([cleanVisit, ...visits]);
      setSuccessMessage("Registro agregado correctamente.");
    }

    resetForm();
  }

  function handleEdit(visit) {
    setEditingId(visit.id);
    setFormData({
      date: visit.date,
      nickname: visit.nickname,
      comment: visit.comment
    });
    setErrors({});
    setSuccessMessage("");
  }

  function handleDelete(id) {
    setVisits(visits.filter((visit) => visit.id !== id));
    setSuccessMessage("Registro eliminado correctamente.");
    if (editingId === id) {
      resetForm();
    }
  }

  return (
    <section id="bitacora" className="section section-alt">
      <div className="section-header">
        <p className="section-kicker">Bitácora de visitas</p>
        <h2>Cuéntanos sobre tu visita a SetupTech Store</h2>
        <p>Los registros se guardan en LocalStorage para mantenerlos en este navegador.</p>
      </div>

      <div className="visit-layout">
        <div>
          <VisitForm
            formData={formData}
            errors={errors}
            editingId={editingId}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onCancel={resetForm}
          />
          <p className="mensaje-exito" aria-live="polite">{successMessage}</p>
        </div>

        <VisitList visits={visits} onEdit={handleEdit} onDelete={handleDelete} />
      </div>
    </section>
  );
}

export default VisitLog;
