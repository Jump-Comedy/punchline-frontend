"use client";
import React from "react";

export default function CancelCart() {
  return (
    <button
      className={"text-xs"}
      type={"button"}
      onClick={() => {
        localStorage.removeItem("cartId");
        window.location.replace("/");
      }}
    >
      Cancel and Start Over
    </button>
  );
}
