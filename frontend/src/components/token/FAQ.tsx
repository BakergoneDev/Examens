import { attemptPrice } from "@/lib/game-contract";

const questions = [
  ["Is BAKE free?", "Yes. You only pay the network fee."],
  ["Can I save my BAKE?", "Yes. Unused BAKE stays in your wallet."],
  [
    "Can I play more often if I have extra BAKE?",
    "No. One attempt every 24 hours, regardless of your balance.",
  ],
  [
    "What happens if I lose?",
    `You keep your previous wins. The ${attemptPrice} is already gone.`,
  ],
  ["Can I get real bread?", "No. This is a testnet prototype. You'll have to buy your own bread."],
];

export default function FAQ() {
  return (
    <section className="story faq text-left">
      <h2>FAQ</h2>
      {questions.map(([question, answer]) => (
        <details key={question}>
          <summary className="cursor-pointer py-3">{question}</summary>
          <p className="pb-3 pl-4">{answer}</p>
        </details>
      ))}
    </section>
  );
}
