import { Button } from "@/components/ui/button";
import { ResponsiveHeader } from "./ResponsiveHeader";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { integralCF } from "@/styles/fonts";
import items from "../navbar.items";
export default function Header() {
    return (
        <nav>
            <div className="sticky top-0 bg-white z-20">
                <div className="flex relative max-w-frame mx-auto items-center justify-between md:justify-start py-5 md:py-6 px-4 xl:px-0">
                    <div className="flex items-center">
                        <div className="block md:hidden mr-4">
                            <ResponsiveHeader items = {items}/>
                        </div>
                        <Link
                            href="/"
                            className={cn([
                                integralCF.className,
                                "text-2xl lg:text-[32px] mb-2 mr-3 lg:mr-10",
                            ])}
                        >
                            SHOP.CO
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    )


}