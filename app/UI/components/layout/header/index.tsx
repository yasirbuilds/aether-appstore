"use client";
import Link from "next/link";
import { useState } from "react";
import { IoClose } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import { navigationItems } from "@/data/navigationData";
import { Logo } from "../../logo";
import { IoIosLogIn } from "react-icons/io";
import { usePathname } from "next/navigation";

export const Header = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  const hideHeader = ["/sign-up", "/login"].includes(pathname)
    ? "hidden"
    : "block";

  return (
    <header className={`flex items-center justify-center w-full ${hideHeader}`}>
      <nav className="hidden md:block fixed backdrop-blur-2xl top-0 left-0 right-0 z-50">
        <div className="flex pt-2 items-center justify-between w-full px-12 container mx-auto">
          <Logo />
          <div className="flex items-center">
            <ul className="flex items-center space-x-8 py-3">
              {navigationItems.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="hover:scale-105 transition ease-in-out duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex items-center space-x-2 ml-12">
              <Link href="/sign-up">
                <button className="bg-white/70 px-2 py-2 border rounded-md text-lg flex items-center w-[120px] justify-center">
                  {" "}
                  sign up
                </button>
              </Link>
              <Link href="/login">
                <button className="bg-white/70 px-2 py-2 rounded-md text-lg flex items-center w-[120px] justify-center">
                  {" "}
                  <IoIosLogIn className="mr-2" />
                  log in
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex md:hidden items-center justify-between px-2 w-full fixed backdrop-blur-2xl top-0 left-0 right-0 z-50">
        <Logo />
        <button onClick={toggleSidebar}>
          <RxHamburgerMenu className="text-3xl" />
        </button>
      </div>

      <div
        className={`fixed md:hidden top-0 left-0 h-screen w-[80vw] md:w-[25vw] bg-white z-50 transform transition-transform duration-500 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-3 w-full">
          <Logo />
          <button onClick={toggleSidebar}>
            <IoClose className="text-4xl text-black bg-gradient-to-r from-primary to-secondary rounded-2xl p-1" />
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="flex flex-col items-center gap-x-3 gap-y-8 border-t border-black pt-8">
          {navigationItems.map((item, index) => (
            <ul key={index} className="md:text-xl">
              <Link href={item.href} className="text-black">
                <li>{item.label}</li>
              </Link>
            </ul>
          ))}
          <div className="flex flex-col space-y-6">
            <Link href="/sign-up">
              <button className="bg-white/70 px-2 py-2 border rounded-md text-lg flex items-center w-[120px] justify-center">
                {" "}
                sign up
              </button>
            </Link>
            <Link href="/login">
              <button className="bg-white/70 px-2 py-2 rounded-md text-lg flex items-center w-[120px] justify-center">
                {" "}
                <IoIosLogIn className="mr-2" />
                log in
              </button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
