import { useMemo, useState } from "react";
import { ArrowUpRight, Code2, Coffee, MousePointer2, Sparkles } from "lucide-react";

export function HeroWorkspace() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const sceneStyle = useMemo(() => ({
    "--tilt-x": `${tilt.x}deg`,
    "--tilt-y": `${tilt.y}deg`
  }), [tilt]);

  function handlePointerMove(event) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    setTilt({ x: Number((x * 9).toFixed(2)), y: Number((y * -7).toFixed(2)) });
  }

  function resetTilt() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div
      className="hero-workspace"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      aria-label="Interactive 3D illustration of a developer workspace"
    >
      <div className="workspace-orbit orbit-a" aria-hidden="true" />
      <div className="workspace-orbit orbit-b" aria-hidden="true" />
      <div className="workspace-glow" aria-hidden="true" />

      <div className="workspace-scene" style={sceneStyle}>
        <div className="workspace-backplate" />
        <div className="workspace-sticky sticky-top">
          <span className="sticky-pin" />
          <small>FIELD NOTES / 001</small>
          <strong>Think clearly.<br />Build thoughtfully.</strong>
          <span className="sticky-rule" />
          <em>— AMR</em>
        </div>

        <div className="workspace-monitor">
          <div className="workspace-monitor-shell">
            <div className="workspace-screen">
              <div className="editor-chrome">
                <div className="editor-dots"><i /><i /><i /></div>
                <span>amrith / portfolio</span>
                <span className="editor-live"><b /> LIVE WORKSPACE</span>
              </div>
              <div className="editor-body">
                <div className="editor-rail">
                  <span className="rail-active"><Code2 size={13} /></span>
                  <span>⌘</span>
                  <span>◇</span>
                  <span>⌁</span>
                </div>
                <div className="editor-main">
                  <div className="editor-file">✳ &nbsp;experience.js <span>×</span></div>
                  <div className="editor-code">
                    <div><i>01</i><span><b>const</b> <strong>amrith</strong> = {"{"}</span></div>
                    <div><i>02</i><span>&nbsp;&nbsp;mindset: <em>"curious"</em>,</span></div>
                    <div><i>03</i><span>&nbsp;&nbsp;approach: <em>"build & learn"</em>,</span></div>
                    <div><i>04</i><span>&nbsp;&nbsp;focus: [</span></div>
                    <div><i>05</i><span>&nbsp;&nbsp;&nbsp;&nbsp;<u>"software"</u>,</span></div>
                    <div><i>06</i><span>&nbsp;&nbsp;&nbsp;&nbsp;<u>"data & AI"</u></span></div>
                    <div><i>07</i><span>&nbsp;&nbsp;]</span></div>
                    <div><i>08</i><span>{"};"}</span></div>
                    <div className="editor-cursor-row"><i>09</i><span className="editor-cursor" /></div>
                  </div>
                  <div className="editor-status"><span>JS</span><span>UTF-8</span><span>Ln 9, Col 1</span></div>
                </div>
                <div className="editor-preview">
                  <div className="preview-label">CURRENT FOCUS</div>
                  <div className="preview-orb"><span /></div>
                  <strong>Ideas into<br />experiences.</strong>
                  <div className="preview-bars"><i /><i /><i /></div>
                </div>
              </div>
            </div>
          </div>
          <div className="workspace-monitor-chin"><span>AMR / 2028</span><b /></div>
          <div className="workspace-monitor-neck" />
          <div className="workspace-monitor-foot" />
        </div>

        <div className="workspace-desk">
          <div className="desk-grain" />
          <div className="workspace-keyboard">
            <div className="keyboard-keys" />
            <div className="keyboard-space" />
          </div>
          <div className="workspace-mouse"><span /></div>
          <div className="workspace-coffee">
            <div className="coffee-steam"><i /><i /><i /></div>
            <div className="coffee-rim" />
            <div className="coffee-handle" />
            <div className="coffee-mark">AMR</div>
          </div>
          <div className="desk-caption">CREATIVE DESK · COIMBATORE, IN</div>
        </div>

        <div className="workspace-float float-status">
          <span className="float-icon"><Sparkles size={14} /></span>
          <span><small>STATUS</small><strong>Always learning</strong></span>
          <b className="status-pulse" />
        </div>
        <div className="workspace-float float-coffee">
          <Coffee size={15} />
          <span>Ideas brewing</span>
        </div>
        <div className="workspace-cursor-hint"><MousePointer2 size={12} /> MOVE TO EXPLORE</div>
      </div>

      <div className="workspace-edge-label">FIG. 01 <span>THE MAKING SPACE</span></div>
      <a className="workspace-link" href="#projects">
        <span>TAKE A LOOK AROUND</span><ArrowUpRight size={14} />
      </a>
    </div>
  );
}
