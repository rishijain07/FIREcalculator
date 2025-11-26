import React, { useState, useRef } from 'react';
import { CalculationResult, ChartDataPoint } from '../types';
import { formatCurrency } from '../services/fireUtils';

interface Props {
  results: CalculationResult;
  onContinue: () => void;
}

const Chart: React.FC<{ data: ChartDataPoint[] }> = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  if (data.length < 2) return null;

  const width = 800;
  const height = 350; // Slightly taller for tooltips
  const padding = 40;
  const graphWidth = width - 2 * padding;
  const graphHeight = height - 2 * padding;

  const maxCorpus = Math.max(...data.map(d => d.corpus), ...data.map(d => d.target));
  
  // Scaling functions
  const getX = (index: number) => {
    return padding + (index / (data.length - 1)) * graphWidth;
  };

  const getY = (value: number) => {
    // Invert Y axis
    return height - padding - (value / maxCorpus) * graphHeight;
  };

  // Generate path for Corpus
  const corpusPath = data.map((d, i) => 
    `${i === 0 ? 'M' : 'L'} ${getX(i)},${getY(d.corpus)}`
  ).join(' ');

  // Generate path for Target line
  const targetPath = data.map((d, i) => 
    `${i === 0 ? 'M' : 'L'} ${getX(i)},${getY(d.target)}`
  ).join(' ');
  
  // Calculate labels
  const startAge = data[0].age;
  const endAge = data[data.length - 1].age;
  const targetVal = data[0].target;

  // Interaction Handlers
  const handleInteraction = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    
    // Convert screen X to SVG X
    const svgX = (x / rect.width) * width;
    
    // Inverse getX to find index
    // svgX = padding + (index / maxIdx) * graphWidth
    let index = Math.round(((svgX - padding) / graphWidth) * (data.length - 1));
    
    // Clamp index
    if (index < 0) index = 0;
    if (index > data.length - 1) index = data.length - 1;
    
    setActiveIndex(index);
  };

  const handleMouseMove = (e: React.MouseEvent) => handleInteraction(e.clientX);
  const handleTouchMove = (e: React.TouchEvent) => handleInteraction(e.touches[0].clientX);
  const handleMouseLeave = () => setActiveIndex(null);

  return (
    <div 
      ref={containerRef}
      className="w-full overflow-hidden bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 mb-8 select-none touch-none cursor-crosshair"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
    >
      <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-4">Growth Projection</h3>
      <div className="relative w-full aspect-[2/1] md:aspect-[3/1]">
         <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full">
            {/* Grid Lines */}
            <line x1={padding} y1={getY(0)} x2={width - padding} y2={getY(0)} stroke="#3f3f46" strokeWidth="1" />
            <line x1={padding} y1={getY(maxCorpus)} x2={width - padding} y2={getY(maxCorpus)} stroke="#3f3f46" strokeWidth="1" opacity="0.5" />
            
            {/* Target Line */}
            <path d={targetPath} fill="none" stroke="#71717a" strokeWidth="2" strokeDasharray="5,5" />
            
            {/* Corpus Line */}
            <path d={corpusPath} fill="none" stroke="#10b981" strokeWidth="3" />
            
            {/* Area under Corpus (Gradient) */}
            <defs>
              <linearGradient id="corpusGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`${corpusPath} L ${getX(data.length - 1)},${height - padding} L ${padding},${height - padding} Z`} fill="url(#corpusGradient)" />

            {/* Labels */}
            <text x={padding} y={height - 10} fill="#71717a" fontSize="12" textAnchor="start">Age {startAge}</text>
            <text x={width - padding} y={height - 10} fill="#71717a" fontSize="12" textAnchor="end">Age {endAge}</text>
            <text x={padding} y={getY(targetVal) - 10} fill="#a1a1aa" fontSize="12">Target: {formatCurrency(targetVal)}</text>

            {/* Interactive Tooltip Layer */}
            {activeIndex !== null && (() => {
                const point = data[activeIndex];
                const x = getX(activeIndex);
                const yCorpus = getY(point.corpus);
                const yTarget = getY(point.target);
                
                // Tooltip Positioning
                const tooltipWidth = 180;
                const tooltipHeight = 90;
                const isRightSide = x > width / 2;
                const tooltipX = isRightSide ? x - tooltipWidth - 20 : x + 20;
                const tooltipY = Math.min(yCorpus, yTarget) - 20 < 0 ? 10 : Math.min(yCorpus, yTarget) - 40;

                return (
                  <>
                    {/* Vertical Line */}
                    <line x1={x} y1={padding} x2={x} y2={height - padding} stroke="#d4d4d8" strokeWidth="1" strokeDasharray="4,4" opacity="0.5" />

                    {/* Point on Corpus */}
                    <circle cx={x} cy={yCorpus} r="6" fill="#10b981" stroke="#18181b" strokeWidth="2" />
                    
                    {/* Point on Target */}
                    <circle cx={x} cy={yTarget} r="4" fill="#71717a" stroke="#18181b" strokeWidth="2" />

                    {/* Tooltip Box */}
                    <rect 
                        x={tooltipX} 
                        y={tooltipY} 
                        width={tooltipWidth} 
                        height={tooltipHeight} 
                        rx="8" 
                        fill="#18181b" 
                        stroke="#3f3f46" 
                        strokeWidth="1"
                        opacity="0.95"
                    />
                    
                    {/* Tooltip Text */}
                    <text x={tooltipX + 15} y={tooltipY + 25} fill="#e4e4e7" fontSize="14" fontWeight="bold">
                      Age: {point.age}
                    </text>
                    
                    <circle cx={tooltipX + 20} cy={tooltipY + 45} r="3" fill="#10b981" />
                    <text x={tooltipX + 35} y={tooltipY + 50} fill="#10b981" fontSize="12">
                       {formatCurrency(point.corpus)}
                    </text>

                    <circle cx={tooltipX + 20} cy={tooltipY + 65} r="3" fill="#71717a" />
                    <text x={tooltipX + 35} y={tooltipY + 70} fill="#a1a1aa" fontSize="12">
                       Target: {formatCurrency(point.target)}
                    </text>
                  </>
                );
            })()}
         </svg>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mt-4 text-xs text-zinc-400">
         <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
            <span>Portfolio Growth</span>
         </div>
         <div className="flex items-center gap-2">
            <div className="w-3 h-1 bg-zinc-500 border-t border-dashed border-zinc-400"></div>
            <span>Target Amount</span>
         </div>
         <div className="hidden md:block text-zinc-600 italic ml-4">
            (Hover over chart to see details)
         </div>
      </div>
    </div>
  );
};

const ResultsView: React.FC<Props> = ({ results, onContinue }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 md:py-12 animate-fade-in-up text-center">
      <h2 className="text-xl md:text-2xl font-bold text-zinc-400 mb-6 md:mb-8 uppercase tracking-widest">The Numbers</h2>

      <div className="grid gap-6 mb-10">
        {/* Simple Number */}
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-zinc-600"></div>
            <p className="text-zinc-400 text-xs md:text-sm uppercase tracking-wide mb-2">Simple Math Calculation</p>
            <p className="text-3xl md:text-5xl font-bold text-white break-words">{formatCurrency(results.simpleFireNumber)}</p>
        </div>

        {/* Real Life Range */}
        <div className="bg-zinc-800 border border-zinc-700 p-6 md:p-8 rounded-lg relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
             <p className="text-emerald-400 text-xs md:text-sm font-bold uppercase tracking-wide mb-4">Real Life Adjusted Range</p>
             <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-4">
                <span className="text-2xl md:text-3xl font-semibold text-zinc-300">{formatCurrency(results.adjustedFireLower)}</span>
                <span className="hidden md:inline text-zinc-500">—</span>
                <span className="inline md:hidden text-zinc-500 text-sm">to</span>
                <span className="text-3xl md:text-5xl font-bold text-white">{formatCurrency(results.adjustedFireUpper)}</span>
             </div>
             <p className="text-zinc-400 text-xs mt-4 max-w-md mx-auto">
                 Adjusted for inflation volatility, market down-cycles, and longevity risk.
             </p>
        </div>

        {/* Chart */}
        <Chart data={results.chartData} />

        {/* Time to Reach */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-lg">
                <p className="text-zinc-400 text-xs md:text-sm uppercase tracking-wide mb-2">Estimated Time</p>
                <p className="text-2xl md:text-3xl font-bold text-white">
                    {results.isAchievable && results.yearsToReach !== null ? (
                        <>
                           {results.yearsToReach} <span className="text-lg md:text-xl font-normal text-zinc-500">Years</span>
                        </>
                    ) : (
                        <span className="text-red-400 text-xl">Goal Unreachable</span>
                    )}
                </p>
             </div>
             <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-lg">
                <p className="text-zinc-400 text-xs md:text-sm uppercase tracking-wide mb-2">Age at FIRE</p>
                <p className="text-2xl md:text-3xl font-bold text-white">
                     {results.ageAtFire || 'N/A'} <span className="text-lg md:text-xl font-normal text-zinc-500">Years Old</span>
                </p>
             </div>
        </div>
      </div>

      <div className="bg-blue-900/20 border border-blue-900/50 p-4 rounded-lg mb-10 text-left">
          <p className="text-blue-200 text-sm">
             <span className="font-bold">Insight:</span> Your FIRE number is not a fixed truth; it’s a scenario. Real life will have uneven returns, surprise expenses, and lifestyle changes. The biggest lever you control today is your <strong>expenses</strong>.
          </p>
      </div>

      <button
        onClick={onContinue}
        className="w-full md:w-auto px-8 py-4 bg-white text-zinc-900 font-bold rounded-full hover:bg-zinc-200 transition-colors shadow-lg shadow-white/10"
      >
        That's the Math. Now let's talk Life &rarr;
      </button>
    </div>
  );
};

export default ResultsView;