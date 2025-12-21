"use client";
import { Application } from "pixi.js";
import { useEffect, useRef, useState } from "react";
import { SeatingChartContainer } from "@utils/seating-map/seating-chart-container";

type SeatingChartFromProps = {
  seatingChartContainer?: SeatingChartContainer;
  bound?: boolean;
};

export default function SeatingChartForm({
  seatingChartContainer,
  bound,
}: SeatingChartFromProps) {
  const [app, setApp] = useState<Application>();
  const [loading, setLoading] = useState(false);
  const stageContainer = useRef<HTMLDivElement>(null);

  // Initialize Pixi Application
  useEffect(() => {
    if (!stageContainer.current || app) return;

    const initApp = async () => {
      const pixiApp = new Application();
      await pixiApp.init({
        background: 0xeeeeee,
        resizeTo: stageContainer.current as HTMLElement,
      });
      stageContainer.current?.appendChild(pixiApp.canvas);
      setApp(pixiApp);
    };

    initApp();

    return () => {
      if (app) {
        app.destroy(true, { children: true });
      }
    };
  }, []);

  // Handle seating chart container changes
  useEffect(() => {
    if (!app || !seatingChartContainer || !stageContainer.current) return;

    app.stage.removeChildren();

    const load = async () => {
      if (typeof window !== "undefined") {
        const pv = await import("pixi-viewport");
        const viewport = new pv.Viewport({
          screenWidth: window.innerWidth,
          screenHeight: window.innerHeight,
          events: app.renderer.events,
        });
        viewport.addChild(seatingChartContainer);
        app.stage.addChild(viewport);
        viewport.drag().pinch().wheel().decelerate();
        seatingChartContainer.viewport = viewport;

        if (bound) {
          setLoading(true);
          setTimeout(() => {
            seatingChartContainer.boundItUp(viewport);
            setLoading(false);
          }, 2000);
        }
      }
    };
    load();
  }, [app, seatingChartContainer, bound]);

  return (
    <>
      <div className={"flex"}>
        <div ref={stageContainer} className={"flex flex-col w-full max-w-full"} style={{ minHeight: '400px' }}>
        </div>
      </div>
      <dialog className={`modal ${loading ? "modal-open" : ""}`}>
        <div className="modal-box w-full text-center max-h-full h-max bg-gray-200">
          <span className="loading loading-bars loading-lg"></span>
        </div>
      </dialog>
    </>
  );
}
