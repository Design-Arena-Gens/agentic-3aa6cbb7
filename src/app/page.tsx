import styles from "./page.module.css";

export default function Home() {
  const schedule = [
    {
      time: "7:30",
      period: "AM",
      title: "Morning clarity",
      detail: "Review priorities while enjoying a mindful breakfast.",
    },
    {
      time: "9:00",
      period: "AM",
      title: "Deep work window",
      detail: "Focus on the most strategic project milestone.",
    },
    {
      time: "12:30",
      period: "PM",
      title: "Recharge break",
      detail: "Step outside, hydrate, and reset your energy.",
    },
    {
      time: "3:00",
      period: "PM",
      title: "Collaboration block",
      detail:
        "Sync with the team, review progress, and unblock key decisions.",
    },
  ];

  const tasks = [
    { label: "Finalize mood-board concepts", status: "in-progress" },
    { label: "Send sprint update to stakeholders", status: "pending" },
    { label: "Outline tomorrow’s top 3 outcomes", status: "pending" },
    { label: "Log wins & gratitude reflections", status: "done" },
  ];

  const highlights = [
    {
      title: "Today’s focus",
      description: "Ship the planning guide draft with clear visuals.",
    },
    {
      title: "Mood check-in",
      description: "Calm & energized — keep a steady pace.",
    },
    {
      title: "Reminder",
      description: "Block 15 minutes at 5 PM to celebrate progress.",
    },
  ];

  return (
    <div className={styles.shell}>
      <div className={styles.blur} />
      <main className={styles.layout}>
        <header className={styles.header}>
          <span className={styles.badge}>Daily planner</span>
          <h1>Design a calm, organized day.</h1>
          <p>
            Align your schedule, tasks, and mindset with a planner that keeps
            things light, smooth, and crystal clear.
          </p>
        </header>

        <section className={styles.grid}>
          <article className={`${styles.panel} ${styles.schedule}`}>
            <div className={styles.panelHeader}>
              <CalendarIcon />
              <div>
                <h2>Timeline</h2>
                <span>Structure every block with intention</span>
              </div>
            </div>
            <ul className={styles.timeline}>
              {schedule.map((item) => (
                <li key={item.time} className={styles.timelineItem}>
                  <div className={styles.time}>
                    <strong>{item.time}</strong>
                    <span>{item.period}</span>
                  </div>
                  <div className={styles.timelineCopy}>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className={`${styles.panel} ${styles.tasks}`}>
            <div className={styles.panelHeader}>
              <ChecklistIcon />
              <div>
                <h2>Priorities</h2>
                <span>Drag & refine your essential checklist</span>
              </div>
            </div>
            <ul className={styles.taskList}>
              {tasks.map((task) => (
                <li key={task.label} className={styles.taskItem}>
                  <span
                    className={`${styles.status} ${
                      styles[`status_${task.status}`]
                    }`}
                  />
                  <span>{task.label}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className={`${styles.panel} ${styles.highlights}`}>
            <div className={styles.panelHeader}>
              <ClockIcon />
              <div>
                <h2>Clarity notes</h2>
                <span>Keep your energy aligned with your goals</span>
              </div>
            </div>
            <div className={styles.highlightList}>
              {highlights.map((item) => (
                <div key={item.title} className={styles.highlightCard}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <footer className={styles.footer}>
          <p>
            Gentle reminder: breathe, hydrate, and finish with gratitude. Calm
            structure sparks your best ideas.
          </p>
        </footer>
      </main>
    </div>
  );
}

function CalendarIcon() {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="8"
        y="12"
        width="48"
        height="44"
        rx="14"
        ry="14"
        fill="url(#calendarGradient)"
      />
      <path
        d="M8 24h48"
        stroke="#fef7fb"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="22" cy="36" r="4" fill="#fef7fb" />
      <circle cx="32" cy="36" r="4" fill="#fef7fb" opacity="0.6" />
      <circle cx="42" cy="36" r="4" fill="#fef7fb" opacity="0.4" />
      <defs>
        <linearGradient
          id="calendarGradient"
          x1="8"
          y1="12"
          x2="56"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#b9cff5" />
          <stop offset="1" stopColor="#f7c6de" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function ChecklistIcon() {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="10"
        y="8"
        width="44"
        height="48"
        rx="16"
        ry="16"
        fill="#f7c6de"
      />
      <path
        d="M22 20h20M22 32h20M22 44h12"
        stroke="#fef6fb"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M18 32l4 4 8-8"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="32" cy="32" r="24" fill="#b9cff5" />
      <circle cx="32" cy="32" r="18" fill="#fff5fb" opacity="0.85" />
      <path
        d="M32 20v12l8 4"
        stroke="#7f9cd9"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="3" fill="#7f9cd9" />
    </svg>
  );
}
