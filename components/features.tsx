import { FaCheckCircle } from "react-icons/fa";

const features = [
  "BEST USER EXPERIENCE",
  "24X7 CUSTOMER SUPPORT",
  "400+ GAMES",
  "2M+ PLAYERS",
  "INSTANT DEPOSIT & WITHDRAWALS",
];

export function Features() {
  return (
    <section id="features" className="py-12 sm:py-16 bg-black cursor-pointer">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 sm:space-y-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 sm:gap-6"
            >
              <FaCheckCircle className="flex-shrink-0 text-yellow-500 text-xl sm:text-2xl" />
              <span className="text-lg sm:text-xl font-bold text-yellow-500">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
