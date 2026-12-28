import type { ComponentProps } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ButtonWithIcon({ children, className, ...props }: ComponentProps<typeof Button>) {
    return (
        <Button
            className={cn(
                "group relative h-16 w-fit cursor-pointer touch-manipulation select-none active:scale-[0.97] overflow-hidden rounded-full p-1 ps-8 pe-20 text-lg font-semibold transition-all duration-500 hover:ps-20 hover:pe-8 data-[press]:ps-20 data-[press]:pe-8 sm:text-xl",
                className,
            )}
            {...props}
        >
            <span className="relative z-10 transition-all duration-500">{children}</span>
            <span aria-hidden="true" className="absolute right-1 flex h-14 w-14 items-center justify-center rounded-full bg-[#10152d] text-[#f4ebdc] transition-all duration-500 group-hover:right-[calc(100%-60px)] group-hover:rotate-45 group-data-[press]:right-[calc(100%-60px)] group-data-[press]:rotate-45">
                <ArrowUpRight size={24} />
            </span>
        </Button>
    );
}