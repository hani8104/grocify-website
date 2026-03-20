import React from "react";

function ReviewCard({ name, image, rating, text }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-lg transition">
      <div className="flex items-center gap-4">
        <img
          src={image}
          alt={name}
          className="w-14 h-14 rounded-full object-cover shadow"
        />
        <div>
          <h3 className="text-lg font-semibold text-slate-800">{name}</h3>
          {/* Stars */}
          <div className="flex text-yellow-400 mt-1 text-sm">
            {"⭐".repeat(rating)}
          </div>
        </div>
      </div>
      <p className="text-sm text-slate-600 mt-3 leading-relaxed">
        {text}
      </p>
    </div>
  );
}

export default ReviewCard;
