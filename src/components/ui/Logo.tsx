import mark from '../../data/logo-mark.json';

/**
 * The AAG mark. The outline lives in logo-mark.json, which the favicon and
 * share-image script reads too. It takes its colour from `currentColor`.
 */
export function Logo({ height = 32 }: { height?: number }) {
  return (
    <span className="logo">
      <svg
        width={Math.round((height * mark.width) / mark.height)} height={height}
        viewBox={`0 0 ${mark.width} ${mark.height}`} fill="currentColor" role="img" aria-label="AAG"
      >
        <path d={mark.path} />
      </svg>
    </span>
  );
}
