// Defines props interface
type Props = {
  yPos: React.SVGAttributes<SVGLineElement>["y2"];
  rotation: number;
  stroke: React.SVGAttributes<SVGLineElement>["stroke"];
  strokeWidth: React.SVGAttributes<SVGLineElement>["strokeWidth"];
};

export function ClockHand({ rotation, yPos, stroke, strokeWidth }: Props) {
  return (
    <line
      x1="50"
      y1="50"
      x2="50"
      y2={yPos}
      stroke={stroke}
      strokeWidth={strokeWidth}
      transform={`rotate(${rotation} 50 50)`}
    />
  );
}
