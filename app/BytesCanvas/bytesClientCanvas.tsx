"use client";

import dynamic from "next/dynamic";

const BytesCanvas = dynamic(() => import("../BytesCanvas/BytesCanvas"), {
  ssr: false,
});

export default function BytesCanvasClient() {
  return <BytesCanvas />;
}