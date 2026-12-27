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
          <a
            href="https://claudia.gallery/"
            target="_blank"
            rel="noopener noreferrer"
          >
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

        <h2>How this project was built</h2>
        <p>
          The character at the center of this video, Claudia, isn't mine. She's
          an open-source, AI-gennerated character released by anabology at{" "}
          <a
            href="https://claudia.gallery/"
            target="_blank"
            rel="noopener noreferrer"
          >
            claudia.gallery
          </a>{" "}
          — free for any artist to pick up and make their own songs and films
          with, in the same spirit as Hatsune Miku being open to any producer.
          Since her original films were released, she's been picked up and
          reinterpreted by a growing wave of independent creators, and this
          video is my own contribution to that body of work.
        </p>
        <p>
          It's also part of a broader, emerging genre sometimes called
          "slopcore." The term plays on "AI slop" — the dismissive label for
          cheap, mass-produced AI content — but flips it: instead of hiding its
          machine origin, slopcore work announces it openly, often making the AI
          itself part of the subject. Where "slop" was meant as an insult,
          slopcore wears it as a genre name, the way "punk" or "slacker" were
          once insults before becoming identities. This video is offered in that
          same spirit — made openly and unapologetically with generative tools,
          not in spite of that fact but because of it.
        </p>
        <p>
          This video is the result of a creative collaboration between myself
          and a set of generative AI tools, used iteratively to bring my vision
          for the song and the character to life. I worked with an AI language
          model to shape the lyrics, and with an AI music tool to compose and
          produce the track, vocals included — each a back-and-forth process
          rather than a single request. From there, I directed every visual
          decision around that recording: her performance and the world she
          inhabits were generated through AI image and video tools, guided shot
          by shot from a fixed visual reference I built rather than left to
          chance. An AI coding assistant worked alongside me as a technical
          collaborator, helping build the custom pipeline that wove these
          individually generated pieces into a finished film.
        </p>
        <p>
          Not everything on screen came from a generative model, though.
          Wherever the piece needed something exact — synchronized lip movement,
          on-screen lyrics, growing network animations, a real price chart — I
          built that piece with precise, hand-written code instead and layered
          it back in, since generative tools still struggle to nail fine detail
          like text, numbers, and timing. The lip sync, in particular, is driven
          by aligning the actual vocal recording to the lyrics directly, rather
          than left to a model's guess.
        </p>
        <p>
          None of this came from a single prompt. The film went through dozens
          of rounds of review and revision, with earlier takes and versions kept
          rather than discarded along the way, and I checked and corrected small
          details — timing, color, alignment — by hand whenever something looked
          off. Every creative decision, from the lyrics and the song to her
          face, the shot list, and the final cut, was mine; the AI tools were
          instruments in that process, not the authors of it.
        </p>
        <p>
          Claudia is an open character by anabology (
          <a
            href="https://claudia.gallery/"
            target="_blank"
            rel="noopener noreferrer"
          >
            claudia.gallery
          </a>
          ).
        </p>

        <h3>Tools used</h3>
        <ul>
          <li>ChatGPT — song lyrics</li>
          <li>Suno — music composition and vocal track</li>
          <li>Claude Code — pipeline engineering and orchestration</li>
          <li>
            OpenAI Platform (platform.openai.com) — GPT-Image generation for
            still frames
          </li>
          <li>Seedance 2.5 — AI video generation for performance footage</li>
          <li>Adobe Creative Suite - image editing and graphics production</li>
          <li>
            Midjourney / GPT-Image — still frames and world/environment imagery
          </li>
          <li>torchaudio (MMS_FA) — forced audio alignment for lip sync</li>
          <li>
            Python / FFmpeg / MediaPipe — procedural visual effects (lyric
            captions, network/chain animations, price chart, face-scan overlay)
            and final compositing
          </li>
        </ul>
      </div>
    </div>
  );
}
