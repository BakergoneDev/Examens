import { formatUnits } from "viem";

export default function TokenBalance({ balance }: { balance: bigint }) {
  return <p className="detail">Balance <span>{formatUnits(balance, 18)} BAKE</span></p>;
}
