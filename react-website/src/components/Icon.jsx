const PATHS = {
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "M6 6l12 12M18 6L6 18",
  edit: "M4 20l1-4L16 5l3 3L8 19l-4 1ZM14 7l3 3",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",
  logout: "M10 4H4v16h6M9 12h12M17 8l4 4-4 4",
  user: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM6 19c1-3 3.5-4 6-4s5 1 6 4",
  drag: "M5 9h14M5 15h14",
  up: "M7 14l5-5 5 5",
  down: "M7 10l5 5 5-5",
};

export default function Icon({ name, className = "um-icon" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
