import { GiCricketBat, GiTennisBall } from "react-icons/gi";
import { FaFootballBall, FaDice } from "react-icons/fa";

const sports = [
  { name: "CRICKET", icon: GiCricketBat },
  { name: "FOOTBALL", icon: FaFootballBall },
  { name: "TENNIS", icon: GiTennisBall },
  { name: "CASINO", icon: FaDice },
];

export function Sports() {
  return (
    <section
      id="sports"
      className="py-12 sm:py-16 bg-black border-t border-yellow-700/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {sports.map((sport, idx) => {
            const Icon = sport.icon;

            return (
              <div
                key={idx}
                className="flex flex-col items-center justify-center gap-4 p-6 sm:p-8
                  bg-gradient-to-b from-yellow-500/10 to-transparent
                  rounded-xl hover:from-yellow-500/20 transition
                  border border-yellow-700/30"
              >
                <Icon className="text-yellow-500 text-4xl sm:text-5xl" />
                <span className="text-center font-bold text-white text-sm sm:text-base cursor-pointer">
                  {sport.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
