import Icon from "@/components/layout/Icon";

type Props = {
  wins: bigint;
  required: bigint | undefined;
};

export default function WinProgress({ wins, required }: Props) {
  return (
    <div className="progress">
      <p className="flex justify-between gap-2">
        Wins <span>{wins.toString()}{required !== undefined && ` / ${required}`}</span>
      </p>
      {required !== undefined && (
        <div className="flex" aria-hidden="true">
          {Array.from({ length: Number(required) }, (_, index) => (
            <Icon key={index} name="loaf" className={index < wins ? "" : "opacity-25"} />
          ))}
        </div>
      )}
    </div>
  );
}
