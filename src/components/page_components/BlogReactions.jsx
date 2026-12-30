"use client";

import { useState, useEffect } from "react";

export default function BlogReactions({
  options,
  postId,
}) {
  const [selected, setSelected] = useState([]);
  const storageKey = `blog-reactions-${postId}`;
  useEffect(() => {
    if (!postId) return;
    try {
      const saved =
        localStorage.getItem(storageKey);
      if (saved) {
        setSelected(JSON.parse(saved));
      }
    } catch (error) {
      console.error(
        "Couldn't read local storage:",
        error,
      );
    }
  }, [storageKey, postId]);

  if (
    !Array.isArray(options) ||
    options.length === 0
  )
    return null;

  const toggleReaction = (option) => {
    setSelected((prev) => {
      const updated = prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option];

      try {
        localStorage.setItem(
          storageKey,
          JSON.stringify(updated),
        );
      } catch (error) {
        console.error(
          "Couldn't save to Local Storage:",
          error,
        );
      }

      return updated;
    });
  };

  return (
    <div className="blog-reactions-div">
      <p className="blog-reactions-title">
        Tell us how you feel
      </p>
      <div className="blog-reactions-list">
        {options.map((option, index) => {
          const isActive =
            selected.includes(option);

          return (
            <button
              key={index}
              type="button"
              onClick={() =>
                toggleReaction(option)
              }
              aria-pressed={isActive}
              className={`blog-reaction-btn ${isActive ? "is-active" : ""}`}
            >
              <span>{option}</span>
              {isActive && (
                <span className="blog-reaction-check">
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
