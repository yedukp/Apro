import { Triangle } from "./Icons";

export default function TriangleMeter({ total, filled }) {
  return (
    <div className="meter">
      {Array.from({ length: total }, (_, i) => (
        <Triangle key={i} color={i < filled ? "#2b2118" : "#d3cdc7"} />
      ))}
    </div>
  );
}