import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { useMemo } from "react";

export type SomeChartData = {
  timestamp: string;
  sensor_type_1: number;
  sensor_type_2: number;
  sensor_type_3: number;
  sensor_type_4: number;
  sensor_type_5: number;
  sensor_type_6: number;
  sensor_type_7: number;
  sensor_type_8: number;
  sensor_type_9: number;
  sensor_type_10: number;
};

interface LargeComponentGraphProps {
  data: SomeChartData[];
  column: string;
}

export function LargeComponentGraph({
  data,
  column,
}: LargeComponentGraphProps) {
  // Some expensive cached operations
  const chartData = useMemo(() => {
    const newArray = [...data];
    return newArray.sort((a, b) => {
      const d1 = Date.parse(a.timestamp);
      const d2 = Date.parse(b.timestamp);
      return d1 - d2;
    });
  }, [data]);

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={chartData}>
        <CartesianGrid />
        {column.length && <Line dataKey={column} />}
        <XAxis dataKey="timestamp" />
        <YAxis />
      </LineChart>
    </ResponsiveContainer>
  );
}
