import Image from "next/image";

export default function PageTitle({ title }: { title: string }) {
  return (
    <h1 className="intro">
      <Image src={`/art/${title.toLowerCase()}.svg`} alt={title} width={380} height={100} />
    </h1>
  );
}
