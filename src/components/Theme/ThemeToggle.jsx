"use client"

import { useTheme } from "next-themes"
import { IoSunny, IoMoon } from "react-icons/io5";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getMountedSnapshot = () => true;
const getServerSnapshot = () => false;

export default function ThemeToggle(){
    const { theme , setTheme } = useTheme()
    const mounted = useSyncExternalStore(subscribe, getMountedSnapshot, getServerSnapshot)

    // تا وقتی که مطمئن نشدیم لود شده، چیزی رندر نکن (یا یک لودینگ ساده)
    if (!mounted) return <div className="w-6 h-6" />;


    return(
        <button
            type="button"
            aria-label={theme === "dark" ? "فعال کردن حالت روشن" : "فعال کردن حالت تاریک"}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/60 bg-white/55 text-amber-500 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/10 in-[.dark]:border-white/10 in-[.dark]:bg-white/[0.04] in-[.dark]:text-violet-300"
        >
            {theme === "dark" ? <IoSunny className="h-5 w-5"/> : <IoMoon className="h-5 w-5 text-primary"/>  }
        </button>
    )
}
