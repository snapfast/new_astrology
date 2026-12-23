import { FC, memo } from 'react';
import { DivisionalChartData } from '@/lib/astrology';

interface KundliChartProps {
  data: DivisionalChartData;
  compact?: boolean;
}

interface HouseConfig {
  rasiX: number;
  rasiY: number;
  rasiAnchor: 'start' | 'end' | 'middle';
  pX: number;
  pY: number;
  pWidth: number;
  pHeight: number;
  orientation: 'horizontal' | 'vertical' | 'diamond';
}

const HOUSE_CONFIGS: Record<number, HouseConfig> = {
  1: {
    rasiX: 200,
    rasiY: 180,
    rasiAnchor: 'middle',
    pX: 125,
    pY: 50,
    pWidth: 150,
    pHeight: 70,
    orientation: 'diamond'
  },
  2: {
    rasiX: 100,
    rasiY: 82,
    rasiAnchor: 'middle',
    pX: 45,
    pY: 15,
    pWidth: 110,
    pHeight: 50,
    orientation: 'horizontal'
  },
  3: {
    rasiX: 82,
    rasiY: 104,
    rasiAnchor: 'middle',
    pX: 10,
    pY: 55,
    pWidth: 55,
    pHeight: 90,
    orientation: 'vertical'
  },
  4: {
    rasiX: 180,
    rasiY: 204,
    rasiAnchor: 'end',
    pX: 25,
    pY: 165,
    pWidth: 120,
    pHeight: 70,
    orientation: 'diamond'
  },
  5: {
    rasiX: 82,
    rasiY: 304,
    rasiAnchor: 'middle',
    pX: 10,
    pY: 255,
    pWidth: 55,
    pHeight: 90,
    orientation: 'vertical'
  },
  6: {
    rasiX: 100,
    rasiY: 322,
    rasiAnchor: 'middle',
    pX: 45,
    pY: 335,
    pWidth: 110,
    pHeight: 50,
    orientation: 'horizontal'
  },
  7: {
    rasiX: 200,
    rasiY: 220,
    rasiAnchor: 'middle',
    pX: 125,
    pY: 280,
    pWidth: 150,
    pHeight: 70,
    orientation: 'diamond'
  },
  8: {
    rasiX: 300,
    rasiY: 322,
    rasiAnchor: 'middle',
    pX: 245,
    pY: 335,
    pWidth: 110,
    pHeight: 50,
    orientation: 'horizontal'
  },
  9: {
    rasiX: 318,
    rasiY: 304,
    rasiAnchor: 'middle',
    pX: 335,
    pY: 255,
    pWidth: 55,
    pHeight: 90,
    orientation: 'vertical'
  },
  10: {
    rasiX: 220,
    rasiY: 204,
    rasiAnchor: 'start',
    pX: 255,
    pY: 165,
    pWidth: 120,
    pHeight: 70,
    orientation: 'diamond'
  },
  11: {
    rasiX: 318,
    rasiY: 104,
    rasiAnchor: 'middle',
    pX: 335,
    pY: 55,
    pWidth: 55,
    pHeight: 90,
    orientation: 'vertical'
  },
  12: {
    rasiX: 300,
    rasiY: 82,
    rasiAnchor: 'middle',
    pX: 245,
    pY: 15,
    pWidth: 110,
    pHeight: 50,
    orientation: 'horizontal'
  }
};

function trimDegree(degStr: string | undefined): string {
  if (!degStr) return '';
  const match = degStr.match(/(\d+°\s*\d+')[^\w]*/);
  if (match) {
    return match[1];
  }
  return degStr;
}

const KundliChartComponent: FC<KundliChartProps> = ({ data, compact = false }) => {
  if (!data || !data.houses || !data.houseRasis || Object.keys(data.houseRasis).length === 0) return null;
  const { houses, houseRasis } = data;

  return (
    <div className={compact
      ? "h-full aspect-square max-h-full max-w-full mx-auto relative p-1"
      : "w-full aspect-square max-w-[500px] xl:max-w-[600px] 2xl:max-w-[700px] mx-auto relative p-4"
    }>
      <svg viewBox="-4 -4 408 408" className="w-full h-full">
        {/* Main Outer Square */}
        <rect x="0" y="0" width="400" height="400" fill="none" stroke="#991B1B" strokeWidth="1.5" strokeOpacity="0.8" />

        {/* Diamond lines */}
        <line x1="0" y1="0" x2="400" y2="400" stroke="#991B1B" strokeWidth="1.5" strokeOpacity="0.8" />
        <line x1="400" y1="0" x2="0" y2="400" stroke="#991B1B" strokeWidth="1.5" strokeOpacity="0.8" />

        {/* Inner Diamond */}
        <line x1="200" y1="0" x2="400" y2="200" stroke="#991B1B" strokeWidth="1.5" strokeOpacity="0.8" />
        <line x1="400" y1="200" x2="200" y2="400" stroke="#991B1B" strokeWidth="1.5" strokeOpacity="0.8" />
        <line x1="200" y1="400" x2="0" y2="200" stroke="#991B1B" strokeWidth="1.5" strokeOpacity="0.8" />
        <line x1="0" y1="200" x2="200" y2="0" stroke="#991B1B" strokeWidth="1.5" strokeOpacity="0.8" />

        {/* House Labels and Planets */}
        {Array.from({ length: 12 }, (_, i) => i + 1).map((houseNum) => (
          <HouseContent
            key={houseNum}
            houseNum={houseNum}
            rasi={houseRasis[houseNum]}
            planets={houses[houseNum]}
          />
        ))}
      </svg>
    </div>
  );
};

interface HouseContentProps {
  houseNum: number;
  rasi: number;
  planets: Array<{ symbol: string, isRetrograde: boolean, isCombust?: boolean, degree?: string }>;
}

const HouseContent: FC<HouseContentProps> = ({ houseNum, rasi, planets }) => {
  const config = HOUSE_CONFIGS[houseNum];
  if (!config) return null;

  // Choose the dynamic container layout class
  let containerClassName = "w-fit mx-auto h-full font-medium text-[15px] ";
  if (config.orientation === 'diamond') {
    if (planets?.length >= 3) {
      containerClassName += "grid grid-cols-3 gap-x-1 gap-y-0.5 place-items-center place-content-center leading-none";
    } else {
      containerClassName += "flex flex-row justify-center items-start gap-1";
    }
  } else if (config.orientation === 'horizontal') {
    if (planets?.length >= 3) {
      containerClassName += "grid grid-cols-2 gap-x-1 gap-y-0.5 place-items-center place-content-center leading-none";
    } else {
      containerClassName += "flex flex-row justify-center items-start gap-1";
    }
  } else {
    // vertical
    if (planets?.length >= 3) {
      containerClassName += "grid grid-cols-2 gap-x-1 gap-y-0.5 place-items-center place-content-center leading-none";
    } else {
      containerClassName += "flex flex-col justify-center items-center gap-0.5";
    }
  }

  return (
    <g>
      {/* Rasi Number (Small, tucked in the inner corner) */}
      <text
        x={config.rasiX}
        y={config.rasiY}
        textAnchor={config.rasiAnchor}
        className="fill-accent font-bold text-[12px] select-none"
      >
        {rasi}
      </text>

      {/* Planets (Positioned in the wider region of the house) */}
      <foreignObject
        x={config.pX}
        y={config.pY}
        width={config.pWidth}
        height={config.pHeight}
        className="overflow-visible"
      >
        <div className={containerClassName}>
          {(planets || []).map((p, i) => {
            const symbolColorClass = p.symbol === 'As' ? 'text-[#9333EA]' : 'text-[#991B1B]';
            return (
              <div key={i} className="flex flex-col items-center">
                <div className={symbolColorClass}>
                  {p.symbol}
                  {p.isRetrograde && <span className="text-[14px] font-normal ml-0.5 select-none text-black">*</span>}
                  {p.isCombust && <span className="text-[10px] font-normal ml-0.5 select-none text-black">^</span>}
                </div>
                {p.degree && (
                  <div className="text-[8px] text-on-surface whitespace-nowrap leading-none">
                    {trimDegree(p.degree)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </foreignObject>
    </g>
  );
};

const KundliChart = memo(KundliChartComponent);
KundliChart.displayName = 'KundliChart';

export default KundliChart;
