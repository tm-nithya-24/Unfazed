import {
  ChevronLeft,
  ChevronRight
} from "lucide-react";

const WEEKDAYS = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun"
];

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function CalendarView({
  currentDate,
  selectedDate,
  appointments,
  onDateSelect,
  onMonthChange
}) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1);

  // Convert Sunday-first indexing into Monday-first indexing.
  const startingDay = (firstDay.getDay() + 6) % 7;

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const todayKey = formatDateKey(new Date());

  const selectedKey = formatDateKey(selectedDate);

  const calendarDays = [];

  // Previous month's trailing dates.
  const previousMonthDays = new Date(
    year,
    month,
    0
  ).getDate();

  for (let index = startingDay - 1; index >= 0; index--) {
    const day = previousMonthDays - index;

    calendarDays.push({
      date: new Date(year, month - 1, day),
      currentMonth: false
    });
  }

  // Current month's dates.
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({
      date: new Date(year, month, day),
      currentMonth: true
    });
  }

  // Next month's leading dates.
  while (calendarDays.length < 42) {
    const nextDay = calendarDays.length - (
      startingDay + daysInMonth
    ) + 1;

    calendarDays.push({
      date: new Date(year, month + 1, nextDay),
      currentMonth: false
    });
  }

  const monthLabel = currentDate.toLocaleDateString(
    "en-IN",
    {
      month: "long",
      year: "numeric"
    }
  );

  const getAppointmentsForDate = (date) => {
    const dateKey = formatDateKey(date);

    return appointments.filter(
      (appointment) => appointment.date === dateKey
    );
  };

  return (
    <section className="calendar-panel">

      <div className="calendar-header">
        <div>
          <span className="section-label">
            CALENDAR
          </span>

          <h2>{monthLabel}</h2>
        </div>

        <div className="calendar-navigation">
          <button
            onClick={() => onMonthChange(-1)}
            aria-label="Previous month"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={() => onMonthChange(1)}
            aria-label="Next month"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="calendar-weekdays">
        {WEEKDAYS.map((day) => (
          <div key={day}>
            {day}
          </div>
        ))}
      </div>

      <div className="calendar-grid">

        {calendarDays.map((item, index) => {
          const dateKey = formatDateKey(item.date);

          const isToday = dateKey === todayKey;

          const isSelected = dateKey === selectedKey;

          const dayAppointments = getAppointmentsForDate(
            item.date
          );

          const hasAppointments = dayAppointments.length > 0;

          return (
            <button
              key={`${dateKey}-${index}`}
              className={[
                "calendar-day",
                !item.currentMonth && "outside-month",
                isToday && "today",
                isSelected && "selected-day",
                hasAppointments && "has-appointments"
              ]
                .filter(Boolean)
                .join(" ")
              }
              onClick={() => onDateSelect(item.date)}
              aria-label={`${item.date.toDateString()}, ${dayAppointments.length} appointments`}
              aria-pressed={isSelected}
            >
              <span className="calendar-day-number">
                {item.date.getDate()}
              </span>

              {hasAppointments && (
                <div className="calendar-day-indicators">
                  {dayAppointments.slice(0, 3).map(
                    (appointment) => (
                      <span
                        key={appointment.id}
                        className={`calendar-indicator indicator-${appointment.status.toLowerCase()}`}
                      />
                    )
                  )}
                </div>
              )}

              {dayAppointments.length > 3 && (
                <span className="calendar-extra-count">
                  +{dayAppointments.length - 3}
                </span>
              )}
            </button>
          );
        })}

      </div>

      <div className="calendar-legend">
        <div>
          <span className="legend-dot legend-scheduled" />
          Scheduled
        </div>

        <div>
          <span className="legend-dot legend-completed" />
          Completed
        </div>

        <div>
          <span className="legend-dot legend-cancelled" />
          Cancelled
        </div>
      </div>

    </section>
  );
}

export default CalendarView;