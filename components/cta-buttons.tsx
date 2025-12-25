import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

export function CTAButtons() {
  return (
    <section className="bg-black py-8 sm:py-12 border-t border-b border-yellow-700/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
          
          {/* Get ID Button */}
          <Link href="https://www.winfix.fun/register?sourceId=winfix_vision1&campaignId=winfix_vision1" className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 px-8 sm:px-10 rounded-full transition transform hover:scale-105 text-lg sm:text-xl shadow-lg">
            GET ID NOW
          </Link>

          {/* WhatsApp Button */}
          <Link  href="" className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 sm:px-10 rounded-full transition transform hover:scale-105 flex items-center justify-center gap-3 text-lg sm:text-xl shadow-lg">
            <FaWhatsapp className="text-2xl" />
            WhatsApp
            <span className="text-sm font-normal">Click To Chat</span>
          </Link>

        </div>
      </div>
    </section>
  );
}
