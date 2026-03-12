import "./Modal.css";

interface Props {
  onClose: () => void;
}

const SHORTCUTS: { group: string; rows: [string, string][] }[] = [
  {
    group: "File",
    rows: [
      ["New diagram", "Ctrl + N"],
      ["Open file", "Ctrl + O"],
      ["Save", "Ctrl + S"],
      ["Save As", "Ctrl + Shift + S"],
    ],
  },
  {
    group: "Edit",
    rows: [
      ["Undo", "Ctrl + Z"],
      ["Redo", "Ctrl + Y"],
      ["Select all", "Ctrl + A"],
      ["Delete selected", "Delete / Backspace"],
      ["Copy", "Ctrl + C"],
      ["Paste", "Ctrl + V"],
      ["Duplicate", "Ctrl + D"],
    ],
  },
  {
    group: "View — UI Scale",
    rows: [
      ["Increase UI scale", "Ctrl + Shift + ="],
      ["Decrease UI scale", "Ctrl + Shift + −"],
      ["Reset UI scale to 100%", "Ctrl + Shift + 0"],
    ],
  },
  {
    group: "View — Canvas",
    rows: [
      ["Zoom in canvas", "Ctrl + ="],
      ["Zoom out canvas", "Ctrl + −"],
      ["Fit diagram to screen", "Ctrl + Shift + H"],
      ["Toggle dark / light mode", "Shift + Alt + D"],
    ],
  },
  {
    group: "Drawing",
    rows: [
      ["Selection tool", "V or 1"],
      ["Rectangle", "R or 3"],
      ["Diamond", "D or 4"],
      ["Ellipse / Circle", "E or 5"],
      ["Arrow", "A or 6"],
      ["Line", "L or 7"],
      ["Freehand draw", "P or 8"],
      ["Text", "T or 9"],
      ["Eraser", "E"],
      ["Hand (pan)", "H"],
    ],
  },
];

export default function ShortcutsModal({ onClose }: Props) {
  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Keyboard Shortcuts">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>Keyboard Shortcuts</h2>
          <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal__body modal__body--shortcuts">
          {SHORTCUTS.map(({ group, rows }) => (
            <section key={group}>
              <h3>{group}</h3>
              <table>
                <tbody>
                  {rows.map(([action, shortcut]) => (
                    <tr key={action}>
                      <td>{action}</td>
                      <td><kbd>{shortcut}</kbd></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
