import Link from "next/link";
import Image from "next/image";

export const Logo = () => {
  return (
    <Link href="/">
      <Image src="/aether.svg" alt="logo" height={60} width={60} />
    </Link>
  );
};
