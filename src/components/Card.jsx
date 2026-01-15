import React from "react";
import { Gauge, Sparkles, Zap } from "lucide-react";

export default function Card({ icon, title, description }) {
  const icons = {
    speed: <Gauge className="w-10 h-10 text-sky-500" />,
    design: <Sparkles className="w-10 h-10 text-cyan-500" />,
    power: <Zap className="w-10 h-10 text-blue-500" />,
  };

  return (
    <div className="bg-white/90 backdrop-blur-lg border border-sky-200 rounded-2xl p-6 shadow-xl hover:translate-y-[-5px] hover:shadow-2xl hover:shadow-sky-300/50 transition-all">
      <div className="mb-4">{icons[icon]}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}
