import { Link } from "react-router-dom";
import { getReminderLabel, formatTime } from "../utils/reminder.js";
import { PillIcon, ClockIcon, DropIcon, CheckIcon, EditIcon } from "./Icons.jsx";

// Shows one medicine in the reminder list
function MedicineCard({ medicine, now, onTaken }) {
  const label = getReminderLabel(medicine, now);

  // "Due Now" -> "due-now". Used as a CSS class to colour the card.
  const tone = label.toLowerCase().replace(" ", "-");

  return (
    <article className={"medicine-card tone-" + tone}>
      <div className="med-icon">
        <PillIcon size={22} />
      </div>

      <div className="med-body">
        <div className="med-title-row">
          <h3>{medicine.name}</h3>
          <span className={"badge badge-" + tone}>{label}</span>
        </div>

        <div className="med-meta">
          <span>
            <ClockIcon size={15} /> {formatTime(medicine.time)}
          </span>
          <span>
            <DropIcon size={15} /> {medicine.dosage}
          </span>
        </div>

        {medicine.notes && <p className="med-notes">{medicine.notes}</p>}
      </div>

      <div className="med-actions">
        <Link
          className="icon-btn"
          to={"/edit-medicine/" + medicine._id}
          aria-label={"Edit " + medicine.name}
          title="Edit"
        >
          <EditIcon size={18} />
        </Link>

        {medicine.status === "Pending" ? (
          <button className="take-btn" onClick={() => onTaken(medicine._id)}>
            <CheckIcon size={16} /> Mark as Taken
          </button>
        ) : (
          <span className="taken-chip">
            <CheckIcon size={16} /> Taken
          </span>
        )}
      </div>
    </article>
  );
}

export default MedicineCard;
