"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { uiText } from "@/lib/ui-text";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setMobileMenuOpen } from "@/store/uiSlice";

const loadSheet = () => import("./MobileMenuSheet");
const MobileMenuSheet = dynamic(loadSheet, { ssr: false });

export const MENU_BUTTON_ID = "mobile-menu-button";

/** The menu itself is downloaded on the first touch, not with the page. */
export function MobileMenu() {
  const open = useAppSelector((state) => state.ui.mobileMenuOpen);
  const dispatch = useAppDispatch();
  const [used, setUsed] = useState(false);

  return (
    <>
      <Button
        id={MENU_BUTTON_ID}
        variant="ghost"
        size="icon-touch"
        className="-mr-2 md:hidden"
        aria-label={uiText.openMenu}
        aria-haspopup="dialog"
        aria-expanded={open}
        onPointerDown={() => void loadSheet()}
        onFocus={() => void loadSheet()}
        onClick={() => {
          setUsed(true);
          dispatch(setMobileMenuOpen(true));
        }}
      >
        <Menu className="size-6" aria-hidden />
      </Button>
      {used && <MobileMenuSheet />}
    </>
  );
}
