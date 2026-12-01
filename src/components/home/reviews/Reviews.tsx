"use client";
import { useEffect, useState, useRef, useMemo } from "react";
import { useQuery } from "@apollo/client/react";
import CustomImage from "@/components/custom-image/CustomImage";
import { GET_REVEIW_QUERY } from "../operation";
import "./review.scss";

function Reviews() {
  const { data, error } = useQuery(GET_REVEIW_QUERY);
  const reviews = useMemo(() => data?.reviews ?? [], [data]);

  const DEFAULT_SLIDE_WIDTH = 400;
  const reviewSectionBodyRef = useRef<HTMLDivElement | null>(null);
  const [isScrollable, setIsScrollable] = useState(false);

  useEffect(() => {
    const reviewData = reviews;
    const getWindowWidth = () => {
      const bodyWidth = reviewSectionBodyRef.current?.clientWidth ?? 0;
      const totalItemWidth = DEFAULT_SLIDE_WIDTH * reviewData.length;
      const isScrollable = totalItemWidth > bodyWidth;
      setIsScrollable(isScrollable);
    };

    getWindowWidth();

    window.addEventListener("resize", getWindowWidth);

    return () => {
      window.removeEventListener("resize", getWindowWidth);
    };
  }, [data, reviews]);

  console.log("An error occur => ", error);

  return (
    <section className="review-section">
      <div className="review-section__header">
        <h3 className="review-section__header-title">Отзывы</h3>
      </div>

      {reviews.length < 1 ? (
        <h4 className="review-section__no-review_title">Отзывы пользователей пока отсутствуют</h4>
      ) : (
        <div className="review-section__body" ref={reviewSectionBodyRef}>
          <div
            className={["review-section__testimonial", isScrollable ? "scroll" : ""].join(" ")}
            aria-label="Testmonial list, scroll sideway"
          >
            {reviews.map((review) => (
              <div
                key={review.id}
                className="review-section__testimonial-item"
                data-testid="review-item"
              >
                <h4 className="review-section__testimonial-title">{review.user}</h4>
                <div className="review-section__testimonial-media">
                  <CustomImage src={review.image?.url ?? ""} fill alt={review.user ?? ""} preload />
                </div>
                <p className="review-section__testimonial-description">{review.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default Reviews;
