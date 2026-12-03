"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  Menu,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

interface NavItem {
  label: string;
  href: string;
  dropdown?: NavItem[];
  icon?: React.ReactNode;
}

interface NavbarProps {
  logo?: string;
  brandName?: string;
  navItems?: NavItem[];
  className?: string;
}

export default function Navbar({
  logo = "/nav-logo.png",
  brandName = "AkiliNova Technologies",
  navItems = [
    { label: "Home", href: "/" },
    {
      label: "About",
      href: "/about",
    },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  className = "",
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState<string | null>(
    null,
  );
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const router = useRouter();

  const pressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const clickCountRef = useRef(0);
  const clickResetTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
    setMobileDropdownOpen(null);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const goToHome = () => {
    closeMenu();
    router.push("/");
  };

  const goToAdminLogin = () => {
    closeMenu();
    router.push("/admin/auth/login");
  };

  const handleBrandClick = () => {
    clickCountRef.current += 1;

    if (clickResetTimerRef.current) {
      clearTimeout(clickResetTimerRef.current);
    }

    clickResetTimerRef.current = setTimeout(() => {
      clickCountRef.current = 0;
    }, 3000);

    if (clickCountRef.current >= 7) {
      clickCountRef.current = 0;

      if (clickResetTimerRef.current) {
        clearTimeout(clickResetTimerRef.current);
      }

      goToAdminLogin();
    }
  };

  const handlePressStart = () => {
    pressTimerRef.current = setTimeout(() => {
      goToAdminLogin();
    }, 1500);
  };

  const handlePressEnd = () => {
    if (pressTimerRef.current) {
      clearTimeout(pressTimerRef.current);
      pressTimerRef.current = null;
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setMobileDropdownOpen(null);
  };

  const toggleDropdown = (label: string) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  const toggleMobileDropdown = (label: string) => {
    setMobileDropdownOpen(mobileDropdownOpen === label ? null : label);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 duration-200 ${
          isScrolled
            ? "bg-white shadow-lg border-gray-100"
            : "bg-gradient-to-b from-gray-900/90 via-gray-900/40 to-transparent backdrop-blur-2xs"
        } ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center gap-3 relative z-[60]">
              <button
                type="button"
                onClick={goToHome}
                onDoubleClick={handleBrandClick}
                onMouseDown={handlePressStart}
                onMouseUp={handlePressEnd}
                onMouseLeave={handlePressEnd}
                onTouchStart={handlePressStart}
                onTouchEnd={handlePressEnd}
                className="flex items-center gap-3 group text-left"
                aria-label="AkiliNova Technologies">
                {logo ? (
                  <img
                    className="h-10 w-10 lg:h-12 lg:w-12 rounded-full transition-transform duration-300 group-hover:scale-105"
                    src={logo}
                    alt={`${brandName} logo`}
                  />
                ) : (
                  <div className="h-10 w-10 rounded-full bg-orange-500" />
                )}

                <div className="flex flex-col leading-none">
                  <span
                    className={`font-black tracking-tight text-xl sm:text-2xl ${
                      isScrolled ? "text-gray-900" : "text-white"
                    }`}>
                    Akili<span className="text-orange-500">Nova</span>
                  </span>

                  <span
                    className={`mt-0.5 text-[10px] uppercase tracking-[0.35em] ${
                      isScrolled ? "text-gray-500" : "text-white/60"
                    }`}>
                    TECHNOLOGIES
                  </span>
                </div>
              </button>
            </div>

            {/* Desktop Nav */}
            <div
              className="hidden lg:flex items-center gap-1"
              ref={dropdownRef}>
              {navItems.map((item) => (
                <div key={item.href} className="relative">
                  {item.dropdown ? (
                    <div className="relative">
                      <button
                        onClick={() => toggleDropdown(item.label)}
                        className={`flex items-center gap-1 px-4 py-2 rounded-md font-medium transition-all duration-300 ${
                          pathname.startsWith(item.href)
                            ? "text-orange-700 bg-orange-50"
                            : isScrolled
                              ? "text-gray-700 hover:text-orange-700 hover:bg-gray-50"
                              : "text-white/90 hover:text-white hover:bg-white/10"
                        }`}>
                        {item.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            openDropdown === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {openDropdown === item.label && (
                        <div className="absolute top-full left-0 mt-2 w-64 bg-white/95 backdrop-blur-xl rounded-md shadow-sm border border-gray-200 overflow-hidden animate-fadeIn">
                          <div className="py-2">
                            {item.dropdown.map((subItem, index) => (
                              <Link
                                key={subItem.href}
                                href={subItem.href}
                                className="block px-4 py-3 text-gray-700 hover:text-orange-700 hover:bg-orange-50/50 transition-colors duration-200 group"
                                onClick={() => setOpenDropdown(null)}
                                style={{ animationDelay: `${index * 50}ms` }}>
                                <div className="flex items-center gap-3">
                                  <div className="w-1.5 h-1.5 bg-gray-300 rounded-full group-hover:bg-orange-500 group-hover:scale-125 transition-all duration-300" />
                                  <span className="font-medium">
                                    {subItem.label}
                                  </span>
                                  <ChevronRight className="h-3 w-3 ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-orange-500" />
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className={`px-4 py-4 rounded-md font-medium transition-all duration-300 relative group ${
                        pathname === item.href
                          ? "text-orange-700"
                          : isScrolled
                            ? "text-gray-700 hover:text-orange-700"
                            : "text-white/90 hover:text-white"
                      }`}>
                      {item.label}
                      <span
                        className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 w-0 ${
                          pathname === item.href
                            ? "w-full bg-gradient-to-r from-orange-500 to-orange-600"
                            : "group-hover:w-full bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-300"
                        }`}
                      />
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Menu Sheet */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <button
                  className={`lg:hidden rounded-md p-2.5 transition-all duration-300 ${
                    isScrolled
                      ? "text-gray-900 hover:bg-gray-100"
                      : "text-white hover:bg-white/10"
                  }`}
                  aria-label="Open menu">
                  <Menu className="size-6" />
                </button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="flex flex-col border-l border-border p-0 w-[85vw] max-w-[360px] bg-background    animate-slideInRight ">
                <SheetHeader className="border-b border-border px-6 py-5 text-left">
                  <div className="flex items-center gap-3">
                    <div>
                      <SheetTitle>
                        <div className="flex items-center gap-3">
                          <img
                            src={logo}
                            alt={brandName}
                            className="size-10 rounded-full object-cover"
                          />

                          <div>
                            <h3 className="font-bold text-gray-950">
                              AkiliNova Technologies
                            </h3>

                            <p className="text-xs font-medium text-gray-500">
                              Building Africa&apos;s Digital Future
                            </p>
                          </div>
                        </div>
                      </SheetTitle>
                    </div>
                  </div>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto px-4 py-0">
                  <div className="mb-4 px-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      Navigation
                    </p>
                  </div>

                  <div className="space-y-1">
                    {navItems.map((item) => {
                      const isActive =
                        pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                      if (item.dropdown) {
                        const isDropdownOpen =
                          mobileDropdownOpen === item.label;

                        return (
                          <div key={item.href} className="space-y-1">
                            <button
                              type="button"
                              onClick={() => toggleMobileDropdown(item.label)}
                              className={`flex w-full items-center justify-between border-l-2 px-4 py-3 text-left text-sm font-medium transition-all ${
                                isActive
                                  ? "border-orange-500 bg-orange-50 text-orange-700"
                                  : "border-transparent text-gray-700 hover:border-gray-200 hover:bg-gray-50"
                              }`}>
                              <span className="flex items-center gap-3">
                                {item.icon && (
                                  <span className="text-orange-500">
                                    {item.icon}
                                  </span>
                                )}
                                {item.label}
                              </span>

                              <ChevronDown
                                className={`size-4 transition-transform ${
                                  isDropdownOpen
                                    ? "rotate-180 text-orange-500"
                                    : "text-gray-400"
                                }`}
                              />
                            </button>

                            <div
                              className={`grid transition-all duration-300 ${
                                isDropdownOpen
                                  ? "grid-rows-[1fr] opacity-100"
                                  : "grid-rows-[0fr] opacity-0"
                              }`}>
                              <div className="overflow-hidden">
                                <div className="ml-5 mt-1 space-y-1 border-l border-gray-200 pl-3">
                                  {item.dropdown.map((subItem) => {
                                    const isSubActive =
                                      pathname === subItem.href;

                                    return (
                                      <SheetClose asChild key={subItem.href}>
                                        <Link
                                          href={subItem.href}
                                          className={`group flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-all ${
                                            isSubActive
                                              ? "text-orange-700"
                                              : "text-gray-500 hover:text-orange-700"
                                          }`}>
                                          <span
                                            className={`size-1.5 rounded-full transition-all ${
                                              isSubActive
                                                ? "bg-orange-500"
                                                : "bg-gray-300 group-hover:bg-orange-400"
                                            }`}
                                          />

                                          <span className="flex-1">
                                            {subItem.label}
                                          </span>

                                          <ChevronRight className="size-4 text-gray-300 transition-all group-hover:translate-x-1 group-hover:text-orange-400" />
                                        </Link>
                                      </SheetClose>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <SheetClose asChild key={item.href}>
                          <Link
                            href={item.href}
                            className={`group flex items-center justify-between border-l-2 px-4 py-3 text-sm font-medium transition-all ${
                              isActive
                                ? "border-orange-500 bg-orange-50 text-orange-700"
                                : "border-transparent text-gray-700 hover:border-gray-200 hover:bg-gray-50"
                            }`}>
                            <span className="flex items-center gap-3">
                              {item.icon && (
                                <span className="text-orange-500">
                                  {item.icon}
                                </span>
                              )}
                              {item.label}
                            </span>

                            <ChevronRight
                              className={`size-4 transition-all ${
                                isActive
                                  ? "text-orange-500"
                                  : "text-gray-300 group-hover:translate-x-1 group-hover:text-orange-400"
                              }`}
                            />
                          </Link>
                        </SheetClose>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-gray-200 bg-gradient-to-r from-white to-orange-50 p-5">
                  <SheetClose asChild>
                    <Link
                      href="/contact"
                      className="group flex w-full items-center justify-center gap-2 rounded-md bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-orange-600 mb-4 ">
                      Get in Touch
                    </Link>
                  </SheetClose>

                  <div className="mb-4 rounded-lg border border-orange-100 bg-orange-50 p-4">
                    <p className="text-sm font-medium text-gray-900">
                      Need a custom solution?
                    </p>

                    <p className="mt-1 text-xs text-gray-600">
                      Talk to our team about websites, mobile apps, AI
                      automation, and business systems.
                    </p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* Styles */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }

        .animate-slideInRight {
          animation: slideInRight 0.3s ease-out forwards;
          opacity: 0;
        }

        /* Smooth scrolling for mobile menu */
        @media (max-width: 1024px) {
          body.menu-open {
            overflow: hidden;
          }
        }
      `}</style>
    </>
  );
}
