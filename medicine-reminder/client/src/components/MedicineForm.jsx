import { useState } from "react";
import { Link } from "react-router-dom";
import InputField from "./InputField.jsx";
import { PillIcon, DropIcon, CalendarIcon, ClockIcon, AlertIcon } from "./Icons.jsx";

// One form used by both the Add and Edit pages.
// initialValues: starting values of the form
// onSubmit: function from the page that saves the data
function MedicineForm({ initialValues, onSubmit, buttonText }) {
  const [formData, setFormData] = useState(initialValues);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading
    setError("");

    if (!formData.name.trim() || !formData.dosage.trim() || !formData.date || !formData.time) {
      setError("Medicine name, dosage, date and time are required");
      return;
    }

    setSaving(true);
    try {
      await onSubmit(formData);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      {error && (
        <p className="alert alert-error">
          <AlertIcon size={18} /> {error}
        </p>
      )}

      <InputField
        name="name"
        label="Medicine Name *"
        icon={<PillIcon size={18} />}
        value={formData.name}
        onChange={handleChange}
        placeholder="e.g. Sample Vitamin C"
        maxLength={100}
      />

      <InputField
        name="dosage"
        label="Dosage *"
        icon={<DropIcon size={18} />}
        value={formData.dosage}
        onChange={handleChange}
        placeholder="e.g. 1 tablet or 5 ml"
        maxLength={50}
      />

      <div className="field-row">
        <InputField
          name="date"
          label="Date *"
          type="date"
          icon={<CalendarIcon size={18} />}
          value={formData.date}
          onChange={handleChange}
        />
        <InputField
          name="time"
          label="Time *"
          type="time"
          icon={<ClockIcon size={18} />}
          value={formData.time}
          onChange={handleChange}
        />
      </div>

      <div className="field">
        <label htmlFor="notes">Notes (optional)</label>
        <textarea
          id="notes"
          name="notes"
          rows="3"
          maxLength={300}
          value={formData.notes}
          onChange={handleChange}
          placeholder="e.g. Take after food"
        />
        <small className="hint hint-right">{formData.notes.length}/300</small>
      </div>

      <div className="form-buttons">
        <Link className="btn btn-outline" to="/dashboard">
          Cancel
        </Link>
        <button className="btn" type="submit" disabled={saving}>
          {saving ? "Saving..." : buttonText}
        </button>
      </div>
    </form>
  );
}

export default MedicineForm;
