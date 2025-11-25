import largeDataArray from "./assets/large_json_data.json" with { type: "json" };
import { type ReactEventHandler, useCallback, useMemo, useState } from "react";
import { LargeComponentGraph } from "./LargeComponentGraph.tsx";

export function LargeComponentGraphWrapper() {
  const [column, setColumn] = useState("");
  const headers = useMemo(() => {
    return Array.from(
      new Set(largeDataArray.map((row) => Object.keys(row)).flat()),
    );
  }, []);

  const onSelect: ReactEventHandler<HTMLSelectElement> = useCallback((e) => {
    setColumn(e.currentTarget.value ?? "");
  }, []);

  return (
    <div style={{ display: "flex", gap: "2rem", flexDirection: "column" }}>
      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexDirection: "column",
          width: "200px",
        }}
      >
        <label htmlFor="col-select">Column</label>
        <select
          name="Column"
          id="col-select"
          value={column}
          onChange={onSelect}
        >
          <option value="">Choose a column</option>
          {headers.map((header) => (
            <option key={header}>{header}</option>
          ))}
        </select>
      </div>
      <LargeComponentGraph data={largeDataArray} column={column} />
    </div>
  );
}
