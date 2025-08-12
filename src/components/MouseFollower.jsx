import React from "react";
import useMouseFollower from "../hooks/useMouseFollower";


export default function MouseFollower() {
  const { inner, outer } = useMouseFollower(0.12);

  return (
    <>
      <div
        className=""
        style={{ left: inner.x, top: inner.y }}
      />
      <div
        className="cursor-outer"
        style={{ left: outer.x, top: outer.y }}
      />
    </>
  );
}
