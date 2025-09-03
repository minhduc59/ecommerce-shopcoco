import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NavMenu } from "../navbar.types";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { integralCF } from "@/styles/fonts";
import Link from "next/link";
import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@radix-ui/react-accordion";

export function ResponsiveHeader({items}: {items: NavMenu}) {
    return (
        <Sheet>
            <SheetTrigger asChild className="cursor-pointer">
                <Image
                    priority
                    src="/icons/menu.svg"
                    height={100}
                    width={100}
                    alt="menu"
                    className="max-w-[22px] max-h-[22px] object-contain"
                />
            </SheetTrigger>
            <SheetContent side="left">
                <SheetHeader>
                    <SheetTitle asChild>
                        <SheetClose asChild>
                            <Link
                                href="/"
                                className={cn([integralCF.className, "text-2xl"])}
                            >
                                SHOP.CO
                            </Link> 
                        </SheetClose>  
                    </SheetTitle>
                </SheetHeader>
                <div className="mt-8 flex flex-col items-start">
                    {items.map((item) => (
                        <React.Fragment key={item.id}>
                            {item.type === "MenuItem" && (
                                <SheetClose asChild className="mb-2 text-base cursor-pointer hover:underline">
                                    <Link href={item.url ?? "/"} className="hover:underline">
                                        {item.label}
                                    </Link>
                                </SheetClose>
                            )}
                            {item.type === "MenuList" && (
                                <div className="mb-2 w-full">
                                    <Accordion type="single" collapsible className="w-full">
                                        <AccordionItem value="item-1">
                                            <AccordionTrigger className="cursor-pointer hover:underline">{item.label}</AccordionTrigger>
                                                <AccordionContent className="flex flex-col p-4 pb-0 border-l">
                                                    {
                                                        item.children?.map((child) => (
                                                            <SheetClose asChild key={child.id}
                                                                className="w-fit py-2 text-base hover:underline"
                                                            >
                                                                <Link href={child.url ?? "/"} className="w-full">
                                                                    {child.label}
                                                                </Link>
                                                            </SheetClose>
                                                        ))
                                                    }
                                                </AccordionContent>
                                        </AccordionItem>
                                    </Accordion>
                                </div>
                            )}
                        </React.Fragment>
                    ))}

                </div>
            </SheetContent>
        </Sheet>
    )
}