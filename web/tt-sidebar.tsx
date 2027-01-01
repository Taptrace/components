"use client";
import { useState } from "react";
import {
  PanelLeft,
  Folder,
  Archive,
  Layers,
  Search,
  ChevronRight,
  ChevronDown,
  FileText,
  X,
} from "lucide-react";

type Project = { name: string; files: string[] };
const samples: Project[] = [
  { name: "Editorial", files: ["Volume 08", "Studio notes", "Spring issue"] },
  { name: "Identity", files: ["Brand system", "Typography", "Colour studies"] },
  { name: "Website", files: ["Homepage", "Mobile navigation"] },
];
export default function Sidebar({
  workspace = "Index Studio",
  projects = samples,
  archive = ["Winter issue", "Launch deck"],
  onNavigate,
}: {
  workspace?: string;
  projects?: Project[];
  archive?: string[];
  onNavigate?: (folder: string, file?: string) => void;
}) {
  const [folder, choose] = useState(0),
    [file, inspect] = useState(""),
    [query, search] = useState(""),
    [collapsed, collapse] = useState(false),
    [expanded, expand] = useState(true);
  const project = projects[folder] ?? { name: "Archive", files: archive };
  function visit(i: number) {
    choose(i);
    inspect("");
    search("");
    onNavigate?.(projects[i]?.name ?? "Archive");
  }
  return (
    <div
      className="ttside"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (query) search("");
          else if (file) inspect("");
          else collapse(true);
        }
      }}
    >
      <style>{styles}</style>
      <div className="tsbody" data-compact={collapsed}>
        <div className="tsrail">
          <div className="tsbrand">
            <Layers size={18} />
            <b>{workspace}</b>
          </div>
          <button
            className="tsprojects"
            aria-expanded={expanded}
            onClick={() => expand(!expanded)}
          >
            Projects{" "}
            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>
          {expanded &&
            projects.map(({ name }, i) => (
              <button
                key={name}
                aria-current={folder === i ? "page" : undefined}
                onClick={() => visit(i)}
              >
                <Folder size={15} />
                {name}
              </button>
            ))}
          <button
            aria-current={folder === -1 ? "page" : undefined}
            onClick={() => visit(-1)}
          >
            <Archive size={15} />
            Archive
          </button>
        </div>
        <div className="tsmain">
          <div className="tshead">
            <button
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!collapsed}
              onClick={() => collapse(!collapsed)}
            >
              <PanelLeft size={17} />
            </button>
            <span>{project.name}</span>
            <ChevronRight size={13} />
            {file || "Files"}
          </div>
          <div className="tsfiles">
            {file ? (
              <>
                <div className="tstitle">
                  <b>{file}</b>
                  <button aria-label="Close file" onClick={() => inspect("")}>
                    <X size={18} />
                  </button>
                </div>
                <div
                  className="tsposter"
                  data-art={project.files.indexOf(file) % 3}
                >
                  <span>{file}</span>
                </div>
              </>
            ) : (
              <>
                <div className="tstitle">
                  <b>{project.name}</b>
                  <label>
                    <Search size={14} />
                    <input
                      aria-label="Find file"
                      placeholder="Find file"
                      value={query}
                      onChange={(e) => search(e.target.value)}
                    />
                  </label>
                </div>
                <div className="tscards">
                  {project.files.map((entry, i) =>
                    entry.toLowerCase().includes(query.trim().toLowerCase()) ? (
                      <button
                        key={entry}
                        onClick={() => {
                          inspect(entry);
                          onNavigate?.(project.name, entry);
                        }}
                      >
                        <span className="tsposter" data-art={i % 3} />
                        <span>
                          <FileText size={14} />
                          {entry}
                        </span>
                      </button>
                    ) : null,
                  )}
                </div>
                {!project.files.some((f) =>
                  f.toLowerCase().includes(query.trim().toLowerCase()),
                ) && (
                  <p role="status">
                    {query ? "No matching files" : "Folder empty"}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
const styles = `
.ttside{container-type:inline-size;overflow:hidden;border:1px solid var(--border, #e1e2e5);border-radius:var(--radius, 16px);background:var(--card, white);box-shadow:0 12px 30px -20px #111a2630;color:var(--card-foreground, #222325);font:13px/1.4 var(--font-sans, Inter,system-ui,sans-serif);text-align:left;letter-spacing:-.018em}
.ttside *{box-sizing:border-box}
.ttside :is(button,input){font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:0;text-align:left;min-width:0}
.ttside button,.tsbrand,.tshead,.tstitle,.tstitle label,.tscards button span:last-child{display:flex;gap:9px;align-items:center}
.ttside button{justify-content:flex-start}
.ttside button:focus-visible,.tstitle label:focus-within{outline:2px solid #445fff}
.tsbody{display:grid;min-height:390px;grid-template-columns:185px minmax(0,1fr)}
.tsbody[data-compact=true]{grid-template-columns:minmax(0,1fr)}
.tsbody[data-compact=true] .tsrail{display:none}
.tsrail{padding:14px;background:var(--muted, #f8f8f8);border-right:1px solid var(--border, #e9e9e9)}
.tsbrand{height:33px;margin:0 7px 24px;font-size:15px}
.tsrail button{height:36px;width:100%;padding:0 9px;color:var(--muted-foreground, #58595e);border-radius:var(--radius, 7px);margin:3px 0}
.tsrail button:hover,.tshead button:hover{background:var(--muted, #efeff0)}
.tsrail button[aria-current]{background:var(--card, white);color:var(--foreground, #191a1b);box-shadow:0 1px 3px #12131a18,0 0 0 1px #12131a09;font-weight:550}
.tsrail button.tsprojects{justify-content:space-between;font-size:12px;color:var(--muted-foreground, #696b72)}
.tshead{padding:13px 16px;border-bottom:1px solid var(--border, #eee);font-size:12px;overflow-wrap:anywhere}
.tshead span{color:var(--muted-foreground, #686970)}
.tshead button,.tstitle button{justify-content:center;width:32px;height:32px;border-radius:6px}
.tsfiles{padding:22px}
.tstitle{justify-content:space-between;flex-wrap:wrap;margin-bottom:20px}
.tstitle b{font-size:21px;letter-spacing:-.04em;overflow-wrap:anywhere}
.tstitle label{padding:7px 9px;border:1px solid var(--border, #e6e6e7);border-radius:var(--radius, 8px);color:var(--muted-foreground, #65656c)}
.tstitle input{width:85px;outline:none;cursor:text}
.tscards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.tscards button{display:grid;grid-template-columns:minmax(0,1fr);align-content:start;gap:10px;font-size:12px;font-weight:510;overflow-wrap:anywhere}
.tsposter{display:grid;place-items:center;position:relative;isolation:isolate;background:#162844;aspect-ratio:4/5;width:100%;overflow:hidden;border-radius:var(--radius, 9px);transition:transform .25s}
.tsposter:before{content:"";position:absolute;inset:-60%;background:repeating-radial-gradient(ellipse at 25% 45%,#d1eddc 0 2%,transparent 2.2% 4%);transform:rotate(-34deg) scaleX(.72);z-index:-1}
.tsposter[data-art="1"]{background:var(--muted, #ffd2ae)}
.tsposter[data-art="1"]:before{background:repeating-conic-gradient(from 0deg,#c43314 0deg 9deg,transparent 9deg 18deg);transform:translateY(11%)}
.tsposter[data-art="2"]{background:var(--muted, #f1eddf)}
.tsposter[data-art="2"]:before{background:repeating-linear-gradient(90deg,#253fc9 0 6%,transparent 6% 9%);transform:rotate(32deg);border-radius:50%;inset:9% -22%}
.tsfiles>.tsposter{aspect-ratio:1.9}
.tsposter span{color:white;background:#121214;padding:8px 13px;font-size:18px}
@media(prefers-reduced-motion:no-preference){.tscards button:hover .tsposter{transform:translateY(-4px)}}
@container(max-width:600px){.tsbody{display:block}.tsrail{border-right:0;border-bottom:1px solid var(--border, #eee);padding:10px;display:flex;flex-wrap:wrap;gap:3px}.tsbrand{width:100%;margin:0 7px}.tsrail button{width:auto;margin:0;font-size:12px;padding:0 7px}.tsfiles{padding:14px}.tscards{grid-template-columns:repeat(2,minmax(0,1fr))}.tshead{padding:8px}.tscards button span:last-child{gap:4px}.tstitle label{width:100%}.tstitle input{flex:1}}

.ttside :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttside,.ttside *,.ttside *::before,.ttside *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`;
