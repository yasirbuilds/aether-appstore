"use client";

import Link from "next/link";
import { ContainerWrapper } from "../../containerWrapper";
import { FooterData, SocialLinks } from "@/data/footerData";
import { usePathname } from "next/navigation";

export const Footer = () => {
  const pathname = usePathname();
  const hideFooter = ["/sign-up", "/login"].includes(pathname)
    ? "hidden"
    : "block";

  return (
    <ContainerWrapper>
      <footer className={`w-[70%] mx-auto h-full ${hideFooter}`}>
        <div className="mt-8 pt-8 flex md:flex-row flex-col items-start justify-between">
          <div className="flex flex-row md:flex-col space-x-6 md:space-x-0 mb-8 md:mb-0 md:space-y-8 mt-5">
            {SocialLinks?.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-black hover:text-gray-600"
              >
                {item.icon}
              </Link>
            ))}
          </div>
          {FooterData.map((section, index) => (
            <div key={index} className="mb-12">
              <h4 className="font-semibold text-xl mb-8">{section.title}</h4>
              <ul className="flex flex-col space-y-4">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-black hover:underline"
                    >
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
    </ContainerWrapper>
  );
};
