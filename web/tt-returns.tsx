"use client";
import { useState, useEffect } from "react";


function Frame({
  brand,
  title,
  accent,
  children,
}: {
  brand: string;
  title: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div className="ttx" style={{ "--tone": accent } as React.CSSProperties}>
      <style>{styles}</style><div className="xtop">
        <strong>
          <i />
          {brand}
        </strong>
        <span>{title}</span>
      </div>
      {children}
    </div>
  );
}
function Done({
  title,
  body,
  reset,
  label = "Start again",
}: {
  title: string;
  body: string;
  reset: () => void;
  label?: string;
}) {
  return (
    <div className="xdone" role="status">
      <i>✓</i>
      <h3>{title}</h3>
      <p>{body}</p>
      <button onClick={reset}>{label}</button>
    </div>
  );
}
export default function Returns() {
  const [stage, go] = useState(0),
    [reason, set] = useState("Too small"),
    [size, fit] = useState("M"),
    [refund, pay] = useState(false);
  return (
    <Frame brand="Forme" title="Order 8062" accent="#244537">
      <div className="xsplit">
        <div>
          <div className="deeptee">
            <svg
              viewBox="0 0 220 205"
              width="100%"
              aria-label="Sage cotton tee"
            >
              <path
                fill="#425744"
                d="M75 15Q110 47 145 15L174 24 213 68 180 95 161 78 165 186Q110 198 55 186L59 78 40 95 7 68 46 24Z"
              />
              <path
                d="M75 15Q110 65 145 15M58 179Q110 189 162 179"
                stroke="#93aa91"
                fill="none"
              />
              <text
                x="127"
                y="71"
                fill="white"
                style={{ fontSize: 8, color: "white" }}
              >
                forme
              </text>
            </svg>
          </div>
          <b>Everyday tee · Sage / S</b>
          <small>€48 · Delivered 3 days ago</small>
        </div>
        <div>
          {stage === 0 ? (
            <>
              <h3>What went wrong?</h3>
              {["Too small", "Damaged", "Changed my mind"].map((r) => (
                <button
                  key={r}
                  aria-pressed={reason === r}
                  onClick={() => {
                    set(r);
                    pay(r !== "Too small");
                  }}
                >
                  {r}
                </button>
              ))}
              <button className="go" onClick={() => go(1)}>
                Choose resolution
              </button>
            </>
          ) : stage === 1 ? (
            <>
              <h3>Make it right</h3>
              {reason !== "Changed my mind" && (
                <button aria-pressed={!refund} onClick={() => pay(false)}>
                  Free exchange
                </button>
              )}
              <button aria-pressed={refund} onClick={() => pay(true)}>
                Refund to card
              </button>
              {!refund ? (
                <div className="xrow">
                  {["S", "M", "L"].map((v) => (
                    <button
                      key={v}
                      disabled={v === "S" && reason === "Too small"}
                      aria-pressed={v === size}
                      onClick={() => fit(v)}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              ) : (
                <p>
                  {reason === "Damaged"
                    ? "€48 · No return fee"
                    : "€44 · €4 postage deducted"}
                </p>
              )}
              <button className="go" onClick={() => go(2)}>
                Confirm demo return
              </button>
              <button
                onClick={() => {
                  go(0);
                  fit("M");
                }}
              >
                Back
              </button>
            </>
          ) : (
            <>
              <small>RETURN R8062</small>
              <h3>
                {refund ? "Refund pending" : "Size " + size + " reserved"}
              </h3>
              <progress max="3" value={stage - 1} />
              <p>
                {stage === 2
                  ? "Drop off the parcel using code 4918."
                  : stage === 3
                    ? "On its way to Forme."
                    : "Return received. " +
                      (refund ? "Refund issued." : "Replacement sent.")}
              </p>
              <button
                className="go"
                onClick={() => go(stage === 4 ? 0 : stage + 1)}
              >
                {stage === 4 ? "Start again" : "Simulate next update"}
              </button>
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

const styles = `.ttx {
  container: demo / inline-size;
  background: var(--card, #fff);
  border-radius: var(--radius, 22px);
  box-shadow:
    0 24px 60px -22px #17274840,
    0 2px 6px #101c3210;
  font:
    14px/1.5 var(--font-sans, "Inter Variable",
    Inter,
    system-ui,
    sans-serif);
  color: var(--card-foreground, #131821);
  letter-spacing: -0.02em;
  padding: clamp(15px, 3vw, 30px);
  box-sizing: border-box;
  overflow-wrap: anywhere;
  min-width: 0;
}
.ttx * {
  box-sizing: border-box;
  min-width: 0;
  letter-spacing: inherit;
  margin: 0;
  font: inherit;
  color: inherit;
}
.ttx :is(.xtop, .xrow, label, button) {
  display: flex;
  align-items: center;
  gap: 8px;
}
.ttx .xtop {
  padding-bottom: 18px;
  border-bottom: 1px solid var(--border, #e8ebee);
  margin-bottom: 20px;
  justify-content: space-between;
}
.ttx .xtop strong {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 19px;
  letter-spacing: -0.06em;
  font-weight: 720;
}
.ttx .xtop i {
  width: 17px;
  height: 17px;
  border-radius: 45% 45% 45% 0;
  transform: rotate(-25deg);
  background: var(--tone);
}
.ttx .xtop span,
.ttx small {
  font-size: 12px;
  color: var(--muted-foreground, #565e69);
}
.ttx .xsplit {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7%;
  align-items: center;
  padding: 12px 0;
}
.ttx .xsplit > div,
.ttx form,
.ttx .xdone {
  display: grid;
  align-content: center;
  gap: 12px;
}
.ttx h3 {
  font-size: clamp(22px, 5cqw, 35px);
  line-height: 1.13;
  font-weight: 630;
  letter-spacing: -0.05em;
}
.ttx b {
  font-weight: 600;
}
.ttx p {
  font-size: 14px;
  color: var(--muted-foreground, #555e69);
  line-height: 1.6;
}
.ttx strong {
  font-size: 21px;
  font-weight: 600;
  color: var(--primary, var(--tone));
}
.ttx :is(button, input, select, textarea, label) {
  border: 1px solid var(--border, #dfe3e9);
  border-radius: var(--radius, 12px);
  background: var(--card, white);
  padding: 11px 13px;
  width: 100%;
  min-height: 44px;
}
.ttx :is(button, label, select) {
  cursor: pointer;
  font-weight: 520;
}
.ttx button {
  justify-content: center;
  text-align: center;
  transition: background 0.22s;
}
.ttx button:hover {
  border-color: var(--tone);
}
.ttx button[aria-pressed="true"],
.ttx label:has(:checked) {
  background: color-mix(in srgb, var(--primary, var(--tone)) 10%, var(--card, white));
  border-color: var(--tone);
  color: var(--primary, var(--tone));
}
.ttx :is(button, input, textarea, select):focus-visible {
  outline: 3px solid #4789ff;
  outline-offset: 2px;
}
.ttx button:disabled {
  opacity: 0.5;
  cursor: default;
}
.ttx button.go {
  background: var(--primary, var(--tone));
  color: var(--primary-foreground, white);
  border-color: transparent;
  font-weight: 590;
}
.ttx input[type="checkbox"] {
  appearance: auto;
  width: 17px;
  height: 17px;
  min-height: 0;
}
.ttx :is(input, progress) {
  accent-color: var(--tone);
}
.ttx progress {
  width: 100%;
  height: 13px;
}
.ttx .xrow {
  justify-content: space-between;
  margin: 10px 0;
  flex-wrap: wrap;
}
.ttx .xrow > * {
  flex: 1;
}
.ttx .xrow button {
  width: auto;
  padding-inline: 9px;
}
.ttx .xrow input {
  flex: 2;
  min-width: 120px;
}
.ttx .xweek .xrow b {
  flex: 4;
  text-align: center;
  font-size: 13px;
}
.ttx .xline {
  padding: 10px 0;
  border-bottom: 1px solid var(--border, #edf0f4);
}
.ttx .xdone {
  justify-items: center;
  text-align: center;
  padding: 32px 0;
}
.ttx .xdone i {
  background: var(--muted, #e2f6ec);
  color: var(--muted-foreground, #107957);
  padding: 10px 16px;
  border-radius: 100px;
  font-size: 23px;
}
.ttx .xsplit .xart {
  position: relative;
  overflow: hidden;
  padding: 24px;
  min-height: 230px;
  border-radius: var(--radius, 18px);
  color: white;
  background:
    radial-gradient(ellipse at 115% -15%, #9ef7ff, transparent 58%),
    linear-gradient(130deg, var(--tone), #061d56);
  isolation: isolate;
}
.ttx .xart:before {
  content: "";
  position: absolute;
  inset: -40% -50% -50% 20%;
  z-index: -1;
  background: repeating-radial-gradient(
    ellipse at center,
    #ffffff40 0 1px,
    transparent 1px 9px
  );
  transform: rotate(36deg);
}
.ttx .xart :is(small, p, strong) {
  color: white;
}
.ttx .xsplit .beanx {
  background: linear-gradient(135deg, #d05a3b, #681a0a);
}
.ttx .beanx h3 {
  font: italic 54px/1 Georgia;
  letter-spacing: -0.08em;
}
.ttx .xsplit .hillx {
  background: linear-gradient(#8ac2c5, #ffd8a1 55%, #17504c 56%);
  align-content: end;
}
.ttx .hillx:before {
  inset: 0;
  transform: none;
  clip-path: polygon(
    0 42%,
    20% 27%,
    35% 45%,
    64% 20%,
    100% 52%,
    100% 100%,
    0 100%
  );
  background: linear-gradient(150deg, #77a894, #073230 72%);
}
.ttx .xsplit .duskx,
.ttx .album i {
  background:
    radial-gradient(circle at 70% 22%, #ffb34e, transparent 34%),
    linear-gradient(135deg, #b84631, #231931 72%);
}
.ttx .album i {
  height: 44px;
  width: 44px;
  border-radius: 7px;
}
.ttx .album:nth-child(even) i {
  filter: hue-rotate(160deg);
}
.ttx button.album {
  justify-content: start;
  gap: 15px;
}
.ttx .xlog {
  display: grid;
  gap: 12px;
  max-height: 215px;
  overflow: auto;
}
.ttx .xgrid {
  display: grid;
  grid-template-columns: 40px repeat(7, minmax(0, 1fr));
  gap: 3px;
  align-items: center;
  margin: 18px 0;
}
.ttx .xgrid b {
  text-align: center;
  font-size: 12px;
}
.ttx .xgrid button {
  font-size: 11px;
  padding: 3px;
  border-radius: var(--radius, 7px);
  border-color: var(--border, #e9ecf2);
  min-height: 43px;
  background: var(--muted, #fafbfc);
}
.ttx .xgrid .filled {
  background: var(--muted, #dcf4ea);
  color: var(--foreground, #075744);
}
.ttx .xgrid .filled:nth-child(odd) {
  background: var(--muted, #ffead9);
  color: var(--foreground, #893c0c);
}
.ttx .xgrid button[aria-pressed="true"] {
  background: var(--tone);
  color: white;
}
.ttx .xsplit .xchart {
  display: flex;
  align-items: end;
  gap: 3px;
}
.ttx .xchart button {
  flex-direction: column;
  justify-content: end;
  font-size: 11px;
  border: 0;
  padding: 4px;
  height: 185px;
}
.ttx .xchart i {
  width: 85%;
  background: var(--muted, #a3d8c6);
  border-radius: 6px;
}
.ttx .xchart button[aria-pressed="true"] i {
  background: var(--tone);
}
@container demo (max-width:530px) {
  .ttx .xsplit {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .ttx .xsplit .xart {
    min-height: 156px;
  }
  .ttx .xtop span {
    text-align: right;
  }
  .ttx .xgrid {
    grid-template-columns: 33px repeat(7, minmax(0, 1fr));
    gap: 2px;
  }
  .ttx .xgrid button.filled {
    font-size: 0;
  }
  .ttx .xgrid button.filled:before {
    content: "●";
    font-size: 13px;
  }
  .ttx .xgrid b,
  .ttx .xgrid small {
    font-size: 10px;
  }
  .ttx .xrow {
    font-size: 12px;
  }
  .ttx .xweek .xrow input {
    flex-basis: 100%;
  }
}
.ttx .xgrid.month {
  grid-template-columns: repeat(7, 1fr);
}
.ttx .xgrid.seats {
  grid-template-columns: repeat(6, 1fr);
  margin: 0;
  border-top: 4px solid var(--border, #d5d9de);
  padding-top: 12px;
}
.ttx .seats button:disabled {
  text-decoration: line-through;
  background: var(--muted, #e8e8ed);
}
.ttx .xboard {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 18px;
}
.ttx .xboard > div {
  background: var(--muted, #f5f6f7);
  border-radius: var(--radius, 14px);
  padding: 12px;
}
.ttx .xboard button {
  margin-top: 10px;
}
.ttx .timeitem {
  justify-content: start;
  gap: 14px;
}
.ttx .timeitem b {
  color: var(--tone);
}
@container demo (max-width:530px) {
  .ttx .xboard {
    grid-template-columns: 1fr;
  }
}
.ttx .xweek .xgrid {
  max-height: 405px;
  overflow-y: auto;
  scrollbar-width: thin;
}
.ttx .xweek .xgrid > b {
  position: sticky;
  top: 0;
  background: var(--card, white);
  z-index: 1;
}
.ttx button:active {
  transform: translateY(1px);
}
@media (prefers-reduced-motion: no-preference) {
  .ttx .xdone,
  .ttx .xart {
    animation: ttx-in 0.38s ease-out;
  }
  .ttx .xchart i {
    transition: height 0.38s ease;
  }
}
@keyframes ttx-in {
  from {
    transform: translateY(5px);
    opacity: 0.2;
  }
}
.ttx .ttmeter {
  width: min(190px, 85%);
  aspect-ratio: 1;
  border-radius: 100%;
  margin: auto;
  padding: 12px;
}
.ttx .ttmeter b {
  display: grid;
  place-items: center;
  background: var(--card, white);
  border-radius: 50%;
  height: 100%;
  font-size: 48px;
  letter-spacing: -0.07em;
}
.ttx .ttstamp,
.ttx .ttticket,
.ttx .ttprint {
  display: grid;
  gap: 12px;
  align-content: center;
  min-height: 188px;
  padding: 24px;
  border-radius: var(--radius, 20px);
  background:
    linear-gradient(135deg, #fff8, transparent),
    color-mix(in srgb, var(--tone) 12%, white);
  border: 1px solid #12132c0a;
}
.ttx .ttticket,
.ttx .ttprint {
  background:
    radial-gradient(circle at 90% 15%, #ffffff38, transparent 55%),
    repeating-radial-gradient(
      circle at 100% 100%,
      transparent 0 8px,
      #ffffff17 9px 10px
    ),
    var(--tone);
  color: white;
  box-shadow: 0 12px 18px -12px var(--tone);
}
.ttx .ttticket small {
  color: white;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.ttx .ttprint {
  display: block;
  min-height: 0;
  padding: 52px 18px;
  font-size: 26px;
  line-height: 1.2;
  font-weight: 650;
  border: 6px solid #ffffff85;
}
.ttx .ttbars {
  display: flex;
  align-items: end;
  gap: 4px;
  padding-top: 16px;
  border-bottom: 1px solid var(--border, #dfe3eb);
}
.ttx .ttbars button {
  flex-direction: column;
  padding: 4px 0;
  font-size: 12px;
  border: 0;
}
.ttx .ttbars i {
  width: 75%;
  border-radius: 6px;
  background: var(--tone);
  opacity: 0.28;
}
.ttx .ttbars [aria-pressed="true"] i {
  opacity: 1;
}
.ttx .ttorder {
  display: grid;
  grid-template-columns: 1fr 44px 44px;
  align-items: center;
  gap: 6px;
}
.ttx .deepbill,
.ttx .deephill,
.ttx .deepmap,
.ttx .deeptee {
  position: relative;
  overflow: hidden;
  padding: 24px;
  border-radius: var(--radius, 20px);
  min-height: 196px;
  background: var(--muted, #f0ede6);
  display: grid;
  align-content: center;
  gap: 12px;
}
.ttx .deepbill {
  background:
    repeating-radial-gradient(
      ellipse at 115% 10%,
      #ffffff24 0 1px,
      transparent 2px 9px
    ),
    linear-gradient(130deg, #081944, #3863fa);
  color: white;
}
.ttx .deepbill small {
  color: white;
  letter-spacing: 0.14em;
}
.ttx .faces {
  display: flex;
  margin-left: 8px;
}
.ttx .faces b {
  border-radius: 50%;
  background: var(--muted, #c9e6ff);
  color: var(--foreground, #123059);
  padding: 9px 14px;
  border: 2px solid white;
  margin-left: -8px;
}
.ttx .faces b:nth-child(even) {
  background: var(--muted, #ffdfbc);
}
.ttx .deeptee svg {
  height: 196px;
  filter: drop-shadow(3px 8px 7px #20281a36);
}
.ttx .deephill {
  background:
    radial-gradient(ellipse at 98% 118%, #184751 0 45%, transparent 45.5%),
    radial-gradient(ellipse at 0% 146%, #4e8e87 0 50%, transparent 50.5%),
    radial-gradient(circle at 75% 29%, #ffe8a6 0 11%, transparent 11.5%),
    linear-gradient(#a7dfe9, #fceccf);
  align-content: start;
}
.ttx .deepmap {
  background:
    linear-gradient(54deg, transparent 45%, #aad2f2 45% 54%, transparent 54%),
    repeating-linear-gradient(104deg, #fff 0 6px, transparent 6px 44px),
    repeating-linear-gradient(14deg, #fff 0 5px, #e6e5d9 5px 35px);
}
.ttx .deepmap i {
  position: absolute;
  top: 36%;
  width: 32px;
  height: 32px;
  border-radius: 50% 50% 50% 0;
  transform: rotate(-45deg);
  background: var(--card, white);
  border: 10px solid var(--tone);
  transition: left 0.4s;
}
.ttx :is(.galleryArt, .kiln40, .record40, .breathe40, .shelf40) {
  isolation: isolate;
  overflow: hidden;
  position: relative;
  display: grid;
  place-items: center;
  min-height: 220px;
  border-radius: var(--radius, 20px);
  padding: 22px;
}
.ttx .galleryArt {
  background: var(--muted, #ffdfbe);
  justify-items: start;
  gap: 14px;
  color: var(--foreground, #742215);
}
.ttx .galleryArt strong {
  font:
    italic 600 60px/0.85 Georgia,
    serif;
  color: var(--foreground, #541806);
  letter-spacing: -0.08em;
}
.ttx .galleryArt i {
  position: absolute;
  width: 72%;
  aspect-ratio: 1;
  border-radius: 100%;
  right: -18%;
  bottom: -18%;
  background: repeating-radial-gradient(#ec4824 0 7px, #ffbb82 8px 10px);
  z-index: -1;
}
.ttx .stub40 {
  height: 52px;
  background: repeating-linear-gradient(
    90deg,
    #181818 0 3px,
    white 3px 6px,
    #181818 6px 7px,
    white 7px 9px,
    #181818 9px 14px,
    white 14px 19px
  );
}
.ttx .kiln40 {
  background: linear-gradient(145deg, #eee4d3, #bc967c);
  display: flex;
  justify-content: center;
  align-items: end;
  padding-bottom: 48px;
}
.ttx .kiln40 i {
  position: relative;
  width: 35%;
  aspect-ratio: 0.96;
  border-radius: 6% 6% 25% 25%;
  box-shadow: 6px 18px 16px -10px #4e291baa;
  background: linear-gradient(
    90deg,
    #967764,
    #e2c6ad 30%,
    #ffedd4 55%,
    #a1846d
  );
}
.ttx .kiln40 i:before {
  content: "";
  position: absolute;
  inset: -9% 0 87%;
  border-radius: 100%;
  box-shadow: inset 0 0 0 3px #f4dfc4;
  background: linear-gradient(#785746, #bb967e);
}
.ttx .kiln40 i:nth-child(2) {
  position: absolute;
  bottom: 44%;
  z-index: -1;
}
.ttx .breathe40 {
  background: linear-gradient(135deg, #e2edf9, #e7dff8);
  min-height: 270px;
}
.ttx .breathe40 i {
  position: absolute;
  width: 164px;
  height: 164px;
  border-radius: 100%;
  background: radial-gradient(circle at 36% 22%, white, #c8c0ff 62%, #8d8ae5);
  box-shadow:
    0 0 0 16px #ffffff42,
    0 0 0 32px #ffffff27;
  transition: transform 1s linear;
  z-index: -1;
}
.ttx .breathe40 b {
  font: italic 28px Georgia;
  color: var(--foreground, #251864);
}
.ttx .shelf40 {
  grid-template-columns: repeat(5, 1fr);
  background: var(--muted, #f1f5fb);
  gap: 7px;
}
.ttx .shelf40 i {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 6px;
  box-shadow: inset 0 -5px 0 #0002;
  transition: background 0.3s;
}
.ttx .record40 {
  color: white;
  min-height: 245px;
  transition: background-color 0.45s;
}
.ttx .record40 i {
  width: 195px;
  max-width: 96%;
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(circle, #111 0 3%, #fea 3% 23%, transparent 23%),
    repeating-radial-gradient(#181818 0 2px, #363636 3px 4px);
  box-shadow: 0 8px 18px #0005;
}
.ttx .record40 span {
  position: absolute;
  bottom: 12px;
  right: 16px;
  letter-spacing: 0.14em;
  font-size: 10px;
}

.ttx :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttx,.ttx *,.ttx *::before,.ttx *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`;
