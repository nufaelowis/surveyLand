import React from "react";
import Link from "next/link";
import Image from "next/image";
import logolight from "../../../../../public/assets/images/logolight.svg";
import logodark from "../../../../../public/assets/images/logodark.svg";

export default function Logo() {
  return (
    <Link href="/">
      {/* Light Mode Logo */}
      <Image src={logolight} alt="survey land" className="block dark:hidden" />

      {/* Dark Mode Logo */}
      <Image src={logodark} alt="survey land" className="hidden dark:block" />
    </Link>
  );
}
