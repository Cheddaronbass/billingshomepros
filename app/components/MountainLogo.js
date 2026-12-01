// Shared approved mountain artwork, with the black matte removed at render time.
export default function MountainLogo({ className, dark = false }) {
  const id = dark ? "mountain-logo-header" : "mountain-logo-hero";
  const clipId = `${id}-ridge-cleanup`;
  return (
    <svg className={className} viewBox="150 15 1370 840" role="img" aria-label="Billings Home Pros">
      <defs>
        <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1 1 1 0 -0.12" />
          {dark && <feColorMatrix type="matrix" values="0.04 0 0 0 0  -0.88 1 0 0 0  -0.8 0 1 0 0  0 0 0 1 0" />}
        </filter>
        <clipPath id={clipId}>
          {/* Trim the cyan tip where it touches the white ridge on the right. */}
          <path clipRule="evenodd" d="M0 0H1606V979H0Z M1299 225L1301 226L1297 231L1297 233L1300 234L1313 229L1315 243L1284 260L1278 247Z" />
        </clipPath>
      </defs>
      <image
        href="/bhp-mountain-logo-master.png"
        width="1606"
        height="979"
        filter={`url(#${id})`}
        clipPath={`url(#${clipId})`}
      />
    </svg>
  );
}
