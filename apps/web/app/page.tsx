"use client";

import { TextInput } from "@repo/ui/text-input";

export default function Home() {
  return (
    <div>
      <TextInput onChange={() => {}} placeholder="Enter your message" />
      <button>Join room</button>
    </div>
  );
}
