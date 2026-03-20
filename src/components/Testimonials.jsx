import React from "react";
import { useData } from "../context/DataContext";
import ReviewCard from "./ReviewCard";

function Testimonials() {
  const { reviews } = useData();
  return (
    <section id="testimonials" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-slate-900 mb-6">
        What Our Customers Say
      </h2>
      <p className="text-slate-600 mb-10 text-sm">
        Real experiences from happy Grocify users.
      </p>

      {/* Grid */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
        {reviews.map((review) => (
          <ReviewCard
            key={review.id}
            name={review.name}
            image={review.image}
            rating={review.rating}
            text={review.text}
          />
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
