import { useEffect, useState } from "react";
import { CONNECTIONS, WORKS } from "../data";
import type { Connection } from "../types";
import Thread from "./Thread";
import AppHeader from "./AppHeader";
import EmptyState from "./EmptyState";
import WorkDetail from "./WorkDetail";
import ConnectionView from "./ConnectionView";
import Shelf2 from "./Shelf2";

function findConnection(id1: number, id2: number): Connection | null {
  const w1 = WORKS.find((w) => w.id === id1);
  const w2 = WORKS.find((w) => w.id === id2);
  if (!w1 || !w2) return null;
  return (
    CONNECTIONS.find(
      (c) =>
        (c.source === w1.title && c.target === w2.title) ||
        (c.source === w2.title && c.target === w1.title)
    ) ?? null
  );
}

export default function LiteraryConnections() {
  const [selected, setSelected] = useState<number[]>([]);
  const [revealConnection, setRevealConnection] = useState(false);

  const activeConnection = selected.length === 2 ? findConnection(selected[0], selected[1]) : null;

  useEffect(() => {
    if (selected.length === 2) {
      setRevealConnection(false);
      const t = setTimeout(() => setRevealConnection(true), 100);
      return () => clearTimeout(t);
    } else {
      setRevealConnection(false);
    }
  }, [selected[0], selected[1]]);


    
  const toggleSelect = (id: number) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const singleSelected = selected.length === 1 ? WORKS.find((w) => w.id === selected[0]) : null;

  const availableConnections =
    selected.length === 1
      ? WORKS.filter((w) => w.id !== selected[0] && findConnection(selected[0], w.id)).map((w) => w.id)
      : [];

  return (
    <div className="app-root">
      <AppHeader hasSelection={selected.length > 0} onClear={() => setSelected([])} />

      <div className="app-main">
        <Thread selected={selected} works={WORKS} />

        <div className="panel-left">
          {selected.length === 0 && <EmptyState />}
          {selected.length === 1 && singleSelected && (
            <WorkDetail work={singleSelected} connectionCount={availableConnections.length} />
          )}
          {selected.length === 2 && (
            <ConnectionView
              selected={selected as [number, number]}
              connection={activeConnection}
              revealed={revealConnection}
            />
          )}
        </div>

        <Shelf2 works={WORKS} selected={selected} availableConnections={availableConnections} onToggleSelect={toggleSelect}/>

        {/* <WorkShelf
          works={WORKS}
          selected={selected}
          availableConnections={availableConnections}
          onToggle={toggleSelect}
        /> */}
      </div>
    </div>
  );
}
