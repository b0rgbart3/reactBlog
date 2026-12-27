"use client";
import { BannerNav } from "../components/banner-nav";
import Image from "next/image";

export function ClaudiaLanding() {
  return (
    <div className="siteWrapper">
      <BannerNav page="claudia" />
      <div className="basicContainer">
        <h1>
          Claudia: <span className="subhead">Synchronicity</span>
        </h1>
        <Image
          src="/claudia-sychronicity-screenshot.jpg"
          alt="Claudia: Synchronicity"
          width={800}
          height={450}
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "8px",
            marginBottom: "16px",
          }}
        />
        <p>
          Claudia: Synchronicity is an exploration of how AI and human
          creativity converge. Watch the video below to see it in action.
        </p>

        <video
          controls
          preload="metadata"
          poster="/claudia-sychronicity-screenshot.jpg"
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "8px",
            margin: "16px 0",
          }}
        >
          <source src="/claudia-synchronicity.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  );
}
