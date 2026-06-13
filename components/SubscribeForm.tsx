"use client";

import { useState } from "react";
import { ArrowIcon } from "./icons";

export default function SubscribeForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return <p className="subscribe__done">Thank you — please check your inbox to confirm.</p>;
  }

  return (
    <form
      className="subscribe"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <input
        type="email"
        required
        placeholder="Your email address"
        aria-label="Your email address"
        className="subscribe__input"
      />
      <button type="submit" className="subscribe__btn" aria-label="Subscribe">
        <ArrowIcon className="ic" />
      </button>
    </form>
  );
}
