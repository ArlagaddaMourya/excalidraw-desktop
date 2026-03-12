import "./Modal.css";

interface Props {
  onClose: () => void;
}

export default function AboutModal({ onClose }: Props) {
  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="About">
      <div className="modal modal--about" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>About</h2>
          <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal__body modal__body--about">
          <div className="about__logo" aria-hidden="true">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#7c9df7" strokeWidth="1.5">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
          </div>
          <h3>Architecture Diagram Editor</h3>
          <p className="about__version">Version 0.1.0</p>
          <p>
            A fully offline desktop diagram editor built on{" "}
            <strong>Excalidraw</strong>, <strong>Tauri</strong>, and{" "}
            <strong>React</strong>.
          </p>
          <ul className="about__features">
            <li>Create and edit architecture diagrams</li>
            <li>Save/load native <code>.excalidraw</code> files</li>
            <li>Export to PNG, SVG, or JSON</li>
            <li>Fully offline — no account or internet required</li>
            <li>Adjustable UI scale for any screen size</li>
          </ul>
          <p className="about__stack">
            Tauri v2 · React 18 · Excalidraw 0.18 · TypeScript · Vite
          </p>
        </div>
      </div>
    </div>
  );
}
