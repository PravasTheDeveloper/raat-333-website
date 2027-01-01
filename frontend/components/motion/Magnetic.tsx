"use client";

const PULL = 0.22;

/** Lets a button lean slightly towards the mouse. Does nothing on touch screens. */
export function Magnetic({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="magnetic"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        // Measured once per hover, so moving the mouse never forces a layout.
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.dataset.centre = `${box.left + box.width / 2},${box.top + box.height / 2}`;
      }}
      onPointerMove={(event) => {
        const { style, dataset } = event.currentTarget;
        if (!dataset.centre) return;
        const [x, y] = dataset.centre.split(",").map(Number);
        style.translate = `${(event.clientX - x) * PULL}px ${(event.clientY - y) * PULL}px`;
      }}
      onPointerLeave={(event) => {
        delete event.currentTarget.dataset.centre;
        event.currentTarget.style.translate = "";
      }}
    >
      {children}
    </div>
  );
}
