import Image from "next/image";

export default function Avatar({ person, size = 56 }) {
  return person.image ? <Image src={person.image} alt="" width={size} height={size} style={{ width: size, height: size }} className="shrink-0 rounded-2xl object-cover" />
    : <span aria-hidden style={{ width: size, height: size, fontSize: size / 2.4 }} className="grid shrink-0 place-items-center rounded-2xl bg-ink font-display font-bold text-white">{person.name?.[0]?.toUpperCase()}</span>;
}
