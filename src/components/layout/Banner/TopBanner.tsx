import Link from "next/link";
import { X } from "lucide-react";

export default function TopBanner() {
  return (
    <div className="bg-[#000000] text-white text-center py-2 text-sm sm:px-4 xl:px-0">
     <div className="flex justify-center items-center gap-2">
        <p>Sign up and get 20% off to your first order. </p>
        <Link href="#" className="underline cursor-pointer font-medium"> Sign Up Now</Link>
        <button>
            <X size={16} />
        </button>
     </div>
    </div>
  );
}