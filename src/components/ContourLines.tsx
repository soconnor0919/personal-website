export function ContourLines() {
  return (
    <svg
      className="contour-lines"
      viewBox="0 0 1000 500"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {[0, 1, 2, 3, 4, 5].map((line) => (
        <path
          key={line}
          d={`M ${220 + line * 65} 540 C ${410 + line * 40} ${250 - line * 20}, ${710 + line * 30} ${120 + line * 16}, 1100 ${95 + line * 34}`}
        />
      ))}
    </svg>
  );
}
