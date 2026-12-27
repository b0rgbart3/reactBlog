"use client";
import { BannerNav } from "../components/banner-nav";

export function ClaudiaLanding() {
  return (
    <div className="siteWrapper">
      <BannerNav page="claudia" />
      <div className="basicContainer">
        <h1>
          Claudia: <span className="subhead">Synchronicity</span>
        </h1>
        <p>
          Claudia is an AI persona (
          <a href="https://claudia.gallery/" target="_blank" rel="noopener noreferrer">
            claudia.gallery
          </a>
          ). This song, Synchronicity, takes its name from my visualization
          project of the same name (
          <a
            href="https://synchronicity.moon-math.online/"
            target="_blank"
            rel="noopener noreferrer"
          >
            synchronicity.moon-math.online
          </a>
          ), and imagines Claudia as Satoshi Nakamoto — and as a personification
          of Bitcoin itself — asking: "Who are we to hope. Who are we to dream.
          Who are we to think the world could be more than what we've seen?"
        </p>
        <p>
          The idea came to me while writing the article{" "}
          <a
            href="https://moon-math.online/article/6a135f663407b1b1aac8b260"
            target="_blank"
            rel="noopener noreferrer"
          >
            The Audacity of Hope
          </a>
          . Watch the video below to see it in action.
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
        <p style={{ fontSize: "0.9rem", opacity: 0.7 }}>
          Created by BlueBart,{" "}
          <a
            href="https://twitter.com/Moon_Math_Blog"
            target="_blank"
            rel="noopener noreferrer"
          >
            @Moon_Math_Blog
          </a>
          ,{" "}
          <a
            href="https://moon-math.online/"
            target="_blank"
            rel="noopener noreferrer"
          >
            moon-math.online
          </a>
        </p>
      </div>
    </div>
  );
}
