import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

import { Logo } from "./Logo";

const navLink =
  "ui-label inline-flex min-h-11 items-center text-cream transition-colors duration-300 hover:text-blush";
const iconButton =
  "inline-flex size-11 items-center justify-center text-cream transition-colors duration-300 hover:text-blush";
const menuLink =
  "block py-3 font-serif text-[40px] leading-[1.1] font-medium text-cream transition-colors duration-300 hover:text-blush";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-maroon text-cream">
      <div className="container-site grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-20">
        {/* Left: menu button on phones, links on desktop */}
        <div className="flex items-center">
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <div className="lg:hidden">
              <Dialog.Trigger asChild>
                <button type="button" aria-label="Open menu" className={`${iconButton} -ml-3`}>
                  <Menu size={22} strokeWidth={1.4} aria-hidden="true" />
                </button>
              </Dialog.Trigger>
            </div>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-maroon-950/60 duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-y-0 left-0 z-50 flex h-dvh w-[88vw] max-w-[420px] flex-col bg-maroon px-5 pb-8 text-cream duration-300 data-[state=closed]:animate-out data-[state=closed]:slide-out-to-left data-[state=open]:animate-in data-[state=open]:slide-in-from-left"
              >
                <div className="flex h-16 items-center justify-between">
                  <Dialog.Title className="eyebrow text-blush">Menu</Dialog.Title>
                  <Dialog.Close asChild>
                    <button type="button" aria-label="Close menu" className={`${iconButton} -mr-3`}>
                      <X size={22} strokeWidth={1.4} aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>
                <nav aria-label="Menu" className="mt-8 flex flex-col">
                  <Link to="/shop" onClick={close} className={menuLink}>
                    Shop
                  </Link>
                  <Link to="/" hash="story" onClick={close} className={menuLink}>
                    Our <em>story</em>
                  </Link>
                  <Link to="/journal" onClick={close} className={menuLink}>
                    Journal
                  </Link>
                  <Link to="/contact" onClick={close} className={menuLink}>
                    Contact
                  </Link>
                  <Link to="/checkout" onClick={close} className={menuLink}>
                    Cart
                  </Link>
                </nav>
                <div className="mt-auto border-t border-blush/20 pt-6">
                  <Logo className="h-6" />
                  <p className="mt-3 font-serif text-lg italic text-blush">made to be adored.</p>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>

          <nav aria-label="Main" className="items-center gap-9 max-lg:hidden flex">
            <Link to="/shop" className={navLink}>
              Shop
            </Link>
            <Link to="/" hash="story" className={navLink}>
              Our Story
            </Link>
            <Link to="/journal" className={navLink}>
              Journal
            </Link>
          </nav>
        </div>

        {/* Centre: logo */}
        <Link to="/" aria-label="Aadorique home" className="inline-flex min-h-11 items-center">
          <Logo className="h-[26px] lg:h-[30px]" />
        </Link>

        {/* Right */}
        <div className="flex items-center justify-end gap-7">
          <div className="hidden lg:block">
            <Link to="/contact" className={navLink}>
              Contact
            </Link>
          </div>
          <Link to="/checkout" aria-label="Cart" className={`${iconButton} -mr-3 lg:mr-0 lg:w-auto lg:gap-2.5`}>
            <span className="ui-label hidden lg:inline">Cart</span>
            <ShoppingBag size={20} strokeWidth={1.4} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
