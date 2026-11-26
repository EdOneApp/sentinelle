export default function Icon({ kind = "grid" }: { kind?: string }) {
  const paths: Record<string, string> = {
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    badge: "M4 6h16v15H4zM9 3h6v5H9zM8 13h3m-3 4h8",
    qr: "M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v2h-2zM19 19h2v2h-2zM15 19v2m6-6v2",
    face: "M4 8V4h4m8 0h4v4m0 8v4h-4M8 20H4v-4M8 9h.01M16 9h.01M8 14c2 3 6 3 8 0",
    clock: "M12 22a10 10 0 100-20 10 10 0 000 20zm0-16v6l4 2",
    calendar: "M4 5h16v16H4zM8 2v6m8-6v6M4 10h16m-12 5h3m3 0h2",
    people:
      "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8M18 3a4 4 0 010 8m4 10v-2a4 4 0 00-3-3.87",
    chart: "M4 20V10M12 20V4M20 20v-7",
    terminal: "M4 3h16v14H4zM12 17v4m-5 0h10M9 7h6v6H9z",
    shield: "M12 2l9 4v6c0 5-9 10-9 10S3 17 3 12V6l9-4zm-5 10l3 3 7-7",
    check: "M5 12l4 4L19 6",
    search: "M11 18a7 7 0 100-14 7 7 0 000 14m5-2l5 5",
  };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[kind] || paths.grid} />
    </svg>
  );
}
