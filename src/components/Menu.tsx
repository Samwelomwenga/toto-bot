"use client";
import { forwardRef } from "react";
import Profile from "./Profile";
import CreateChat from "./CreateChat";
import { authClient } from "@/lib/auth-client";

type MenuProps = {
  isOpen: boolean;
  children: React.ReactNode;
};
const Menu=forwardRef<HTMLElement,MenuProps>(({ isOpen, children},ref)=> {
  const { data: session } = authClient.useSession();
  const userName = session?.user.name ?? "";

  return (
    
      <aside
      ref={ref}
        className={` bg-gray-600 dark:bg-blue-charcoal text-white  bg-contain w-[17rem] fixed top-0  left-0 md:static h-48 rounded md:w-64  md:rounded-none shadow-md animate-fade-in-right  m-h-svh md:h-full ${
          isOpen ? "block" : "hidden"
        } md:block w-5/6 min-h-screen z-20`}
      >
        <CreateChat />
        {children}

        {userName ? <Profile userName={userName} /> : null}
      </aside>
  
  );
} );
Menu.displayName = "Menu";

export default Menu;
