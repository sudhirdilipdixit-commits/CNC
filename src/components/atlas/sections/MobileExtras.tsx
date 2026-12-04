"use client";

import { useState } from "react";

export default function MobileExtras({
  markersOn,
  onToggleMarkers,
}: {
  markersOn: boolean;
  onToggleMarkers: () => void;
}) {
  const [mbarVisible, setMbarVisible] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <div className="mbar-space" aria-hidden="true" />
      <div className="mbar" id="atlas-mbar" role="region" aria-label="Quick contact" hidden={!mbarVisible}>
        <button type="button" className="mbar__x" aria-label="Hide quick contact bar" onClick={() => setMbarVisible(false)}>
          <svg className="ico" style={{ width: "1rem", height: "1rem" }}><use href="#i-x" /></svg>
        </button>
        <a className="ic" href="tel:+917350460393" aria-label="Call +91 7350 460 393"><svg className="ico"><use href="#i-phone" /></svg></a>
        <a className="ic" href="https://wa.me/917350460393" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg className="ico"><use href="#i-wa" /></svg></a>
        <a className="ai" href="#ai-counsellor">AI Counsellor</a>
        <a className="go" href="/contact/#enquiry">Free Counselling</a>
      </div>

      <div className="chatbot">
        <div className="chatbot__note" hidden={!chatOpen}>
          <b>MagicFlow AI chatbot placeholder.</b> The live chatbot loads here once its embed code is supplied.
        </div>
        <button
          type="button"
          className="chatbot__btn"
          aria-expanded={chatOpen}
          aria-label="Chatbot placeholder"
          onClick={() => setChatOpen((o) => !o)}
        >
          <svg className="ico" style={{ width: "1.5rem", height: "1.5rem" }}><use href="#i-chat" /></svg>
        </button>
      </div>

      <button type="button" className="review" role="switch" aria-checked={markersOn} onClick={onToggleMarkers}>
        Review markers <span className="switch" aria-hidden="true" />
      </button>
    </>
  );
}
