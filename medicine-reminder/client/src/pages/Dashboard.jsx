import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { apiRequest } from "../utils/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import MedicineCard from "../components/MedicineCard.jsx";
import ConfirmModal from "../components/ConfirmModal.jsx";
import Toast from "../components/Toast.jsx";
import {
  PlusIcon,
  PillIcon,
  BellIcon,
  ClockIcon,
  AlertIcon,
  CheckIcon,
  EditIcon,
  TrashIcon,
  SunIcon,
  SunsetIcon,
  MoonIcon,
} from "../components/Icons.jsx";
import {
  getDateString,
  getReminderLabel,
  formatTime,
  formatLongDate,
  getGreeting,
  getWeekDays,
  getDayPart,
} from "../utils/reminder.js";

// The four groups of the reminder list
const dayParts = [
  { name: "Morning", icon: <SunIcon size={16} /> },
  { name: "Afternoon", icon: <SunIcon size={16} /> },
  { name: "Evening", icon: <SunsetIcon size={16} /> },
  { name: "Night", icon: <MoonIcon size={16} /> },
];

function Dashboard() {
  const { token, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // "now" is stored in state. When it changes, React draws the labels again.
  const [now, setNow] = useState(new Date());

  // The day chosen in the week strip (starts with today)
  const [selectedDate, setSelectedDate] = useState(getDateString());

  // The medicine waiting for delete confirmation
  const [medicineToDelete, setMedicineToDelete] = useState(null);

  // A small message at the bottom, for example "Medicine added successfully"
  const [toast, setToast] = useState(null);

  // The Add and Edit pages send a message with navigate(). Show it once.
  useEffect(() => {
    if (location.state && location.state.message) {
      setToast({ text: location.state.message, type: "success" });
      navigate("/dashboard", { replace: true, state: null });
    }
  }, []);

  // Load the medicines of the logged-in user when the page opens
  useEffect(() => {
    async function loadMedicines() {
      try {
        const data = await apiRequest("/medicines", "GET", null, token);
        setMedicines(data.data);
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    }
    loadMedicines();
  }, [token]);

  // Refresh the reminder labels every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 60000);

    // Cleanup: stop the timer when the user leaves this page
    return () => clearInterval(timer);
  }, []);

  async function handleTaken(id) {
    setError("");
    try {
      const data = await apiRequest("/medicines/" + id + "/taken", "PATCH", null, token);
      setMedicines(medicines.map((item) => (item._id === id ? data.data : item)));
      setToast({ text: "Marked as taken", type: "success" });
    } catch (err) {
      setError(err.message);
    }
  }

  async function confirmDelete() {
    const id = medicineToDelete._id;
    setMedicineToDelete(null);
    setError("");
    try {
      await apiRequest("/medicines/" + id, "DELETE", null, token);
      setMedicines(medicines.filter((item) => item._id !== id));
      setToast({ text: "Medicine deleted", type: "success" });
    } catch (err) {
      setError(err.message);
    }
  }

  const today = getDateString(now);
  const isToday = selectedDate === today;
  const weekDays = getWeekDays(now);

  // Medicines of one day, sorted by time (text like "08:00" sorts correctly)
  function medicinesOfDay(dateString) {
    return medicines
      .filter((item) => item.date === dateString)
      .sort((a, b) => a.time.localeCompare(b.time));
  }

  const todaysMedicines = medicinesOfDay(today);
  const dayMedicines = medicinesOfDay(selectedDate);

  function countLabel(list, label) {
    return list.filter((item) => getReminderLabel(item, now) === label).length;
  }

  // Numbers for the hero card (always about today)
  const todayTotal = todaysMedicines.length;
  const todayTaken = countLabel(todaysMedicines, "Taken");
  const percent = todayTotal === 0 ? 0 : Math.round((todayTaken / todayTotal) * 100);
  const nextMedicine = todaysMedicines.find((item) => {
    const label = getReminderLabel(item, now);
    return label === "Due Now" || label === "Upcoming";
  });

  // Progress ring
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const ringOffset = circumference * (1 - percent / 100);

  const firstName = user && user.name ? user.name.split(" ")[0] : "";

  // While loading, show grey placeholder blocks (skeleton)
  if (loading) {
    return (
      <div className="dashboard" aria-busy="true">
        <div className="skeleton skeleton-hero"></div>
        <div className="skeleton skeleton-strip"></div>
        <div className="skeleton skeleton-card"></div>
        <div className="skeleton skeleton-card"></div>
        <div className="skeleton skeleton-card"></div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="hero-text">
          <p className="hero-date">{formatLongDate(today)}</p>
          <h1>
            {getGreeting(now)}
            {firstName && ", " + firstName}
          </h1>
          <p className="hero-sub">
            {todayTotal === 0
              ? "No medicines are scheduled for today."
              : todayTaken + " of " + todayTotal + " medicines taken today."}
          </p>
          {nextMedicine && (
            <p className="hero-next">
              <BellIcon size={16} />
              <span>
                Next: <strong>{nextMedicine.name}</strong> at {formatTime(nextMedicine.time)}
              </span>
            </p>
          )}
        </div>

        <div className="ring" aria-label={percent + " percent taken"}>
          <svg viewBox="0 0 80 80" width="96" height="96">
            <circle cx="40" cy="40" r={radius} className="ring-track" />
            <circle
              cx="40"
              cy="40"
              r={radius}
              className="ring-value"
              strokeDasharray={circumference}
              strokeDashoffset={ringOffset}
              transform="rotate(-90 40 40)"
            />
          </svg>
          <span className="ring-text">{percent}%</span>
        </div>
      </section>

      {error && (
        <p className="alert alert-error">
          <AlertIcon size={18} /> {error}
        </p>
      )}

      {/* ---------- Week strip ---------- */}
      <section className="week-strip" aria-label="This week">
        {weekDays.map((day) => {
          const hasMedicines = medicines.some((item) => item.date === day.dateString);
          let className = "day";
          if (day.dateString === selectedDate) className += " selected";
          if (day.isToday) className += " today";

          return (
            <button
              key={day.dateString}
              className={className}
              onClick={() => setSelectedDate(day.dateString)}
            >
              <span className="day-name">{day.dayName}</span>
              <span className="day-number">{day.dayNumber}</span>
              <span className={hasMedicines ? "day-dot has-dot" : "day-dot"}></span>
            </button>
          );
        })}
      </section>

      {/* ---------- Counts ---------- */}
      <section className="stats">
        <div className="stat stat-due">
          <span className="stat-icon">
            <BellIcon size={20} />
          </span>
          <div>
            <strong>{countLabel(dayMedicines, "Due Now")}</strong>
            <span>Due Now</span>
          </div>
        </div>
        <div className="stat stat-upcoming">
          <span className="stat-icon">
            <ClockIcon size={20} />
          </span>
          <div>
            <strong>{countLabel(dayMedicines, "Upcoming")}</strong>
            <span>Upcoming</span>
          </div>
        </div>
        <div className="stat stat-missed">
          <span className="stat-icon">
            <AlertIcon size={20} />
          </span>
          <div>
            <strong>{countLabel(dayMedicines, "Missed")}</strong>
            <span>Missed</span>
          </div>
        </div>
        <div className="stat stat-taken">
          <span className="stat-icon">
            <CheckIcon size={20} />
          </span>
          <div>
            <strong>{countLabel(dayMedicines, "Taken")}</strong>
            <span>Taken</span>
          </div>
        </div>
      </section>

      {/* ---------- Reminder list ---------- */}
      <div className="section-header">
        <h2>{isToday ? "Today's Reminders" : formatLongDate(selectedDate)}</h2>
        <div className="section-buttons">
          {!isToday && (
            <button className="btn btn-small btn-outline" onClick={() => setSelectedDate(today)}>
              Back to today
            </button>
          )}
          <Link className="btn btn-small" to="/add-medicine">
            <PlusIcon size={16} /> Add Medicine
          </Link>
        </div>
      </div>

      {dayMedicines.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">
            <PillIcon size={30} />
          </span>
          <h3>{isToday ? "Nothing scheduled for today" : "Nothing scheduled for this day"}</h3>
          <p>Add a medicine to see it here.</p>
          <Link className="btn btn-small" to="/add-medicine">
            <PlusIcon size={16} /> Add Medicine
          </Link>
        </div>
      ) : (
        <div>
          {dayParts.map((part) => {
            const list = dayMedicines.filter((item) => getDayPart(item.time) === part.name);
            if (list.length === 0) return null;

            return (
              <div className="part-group" key={part.name}>
                <h3 className={"part-title part-" + part.name.toLowerCase()}>
                  <span className="part-icon">{part.icon}</span>
                  {part.name}
                  <span className="part-count">{list.length}</span>
                </h3>
                <div className="med-list">
                  {list.map((medicine) => (
                    <MedicineCard
                      key={medicine._id}
                      medicine={medicine}
                      now={now}
                      onTaken={handleTaken}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ---------- All medicines ---------- */}
      <div className="section-header all-header">
        <h2>All My Medicines</h2>
        <span className="count-pill">{medicines.length}</span>
      </div>

      {medicines.length === 0 ? (
        <p className="muted">You have not added any medicines yet.</p>
      ) : (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Medicine</th>
                <th>Dosage</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th className="actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {medicines.map((medicine) => {
                const label = getReminderLabel(medicine, now);
                const tone = label.toLowerCase().replace(" ", "-");
                return (
                  <tr key={medicine._id}>
                    <td data-label="Medicine" className="cell-name">
                      {medicine.name}
                    </td>
                    <td data-label="Dosage">{medicine.dosage}</td>
                    <td data-label="Date">{medicine.date}</td>
                    <td data-label="Time">{formatTime(medicine.time)}</td>
                    <td data-label="Status">
                      <span className={"badge badge-" + tone}>{label}</span>
                    </td>
                    <td data-label="Actions" className="table-actions">
                      <Link
                        className="icon-btn"
                        to={"/edit-medicine/" + medicine._id}
                        aria-label={"Edit " + medicine.name}
                        title="Edit"
                      >
                        <EditIcon size={18} />
                      </Link>
                      <button
                        className="icon-btn icon-btn-danger"
                        onClick={() => setMedicineToDelete(medicine)}
                        aria-label={"Delete " + medicine.name}
                        title="Delete"
                      >
                        <TrashIcon size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {toast && (
        <Toast message={toast.text} type={toast.type} onClose={() => setToast(null)} />
      )}

      {medicineToDelete && (
        <ConfirmModal
          title="Delete this medicine?"
          message={"\"" + medicineToDelete.name + "\" will be removed permanently."}
          confirmText="Delete"
          onConfirm={confirmDelete}
          onCancel={() => setMedicineToDelete(null)}
        />
      )}
    </div>
  );
}

export default Dashboard;
