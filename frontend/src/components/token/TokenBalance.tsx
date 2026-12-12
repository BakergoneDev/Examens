import { formatUnits } from "viem";

export default function TokenBalance({ balance }: { balance: bigint }) {
  return <p>Balance: {formatUnits(balance, 18)} BAKE</p>;
}
