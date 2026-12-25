export default function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg aria-hidden="true" className={`icon ${className}`}>
      <use href={`/art/icons.svg#${name}`} />
    </svg>
  );
}
