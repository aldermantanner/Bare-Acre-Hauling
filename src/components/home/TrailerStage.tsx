import { TRAILER_CUBIC_YARDS } from '../../lib/pricing';
import type { Placement } from './loadItems';

/** Top-down 7×14 dump trailer. Phones use this; desktop uses it until the 3D view is ready. */
export function TrailerStage({ placements }: { placements: Placement[] }) {
  return (
    <div className="mx-auto w-full max-w-xl lg:max-w-3xl">
      <div className="relative px-8 pb-8 pt-10">
        <div className="absolute left-[7%] top-1/2 h-3 w-[18%] -translate-y-1/2 bg-[#2a312c]" aria-hidden="true" />
        <div className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-[3px] border-[#d9d3c6] bg-[#1a1e1c]" aria-hidden="true" />
        <div className="absolute right-[18%] top-2 h-6 w-6 rounded-full border-[5px] border-[#17191a] bg-[#d9d3c6]" aria-hidden="true" />
        <div className="absolute right-[30%] top-2 h-6 w-6 rounded-full border-[5px] border-[#17191a] bg-[#d9d3c6]" aria-hidden="true" />
        <div className="absolute bottom-2 right-[18%] h-6 w-6 rounded-full border-[5px] border-[#17191a] bg-[#d9d3c6]" aria-hidden="true" />
        <div className="absolute bottom-2 right-[30%] h-6 w-6 rounded-full border-[5px] border-[#17191a] bg-[#d9d3c6]" aria-hidden="true" />
        <div className="relative aspect-[2/1] bg-[#1f3d2b] shadow-[0_18px_30px_rgba(22,32,24,0.18)]">
          <div className="absolute inset-x-0 top-0 h-2 bg-[#cfc6b4]" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 h-2 bg-[#cfc6b4]" aria-hidden="true" />
          <div className="absolute inset-y-0 left-0 w-2 bg-[#163024]" aria-hidden="true" />
          <div className="absolute inset-y-2 right-0 w-1.5 bg-[#d7c4a4]" aria-hidden="true" />
          <div className="absolute inset-[10px] overflow-hidden bg-[#4e5852]">
            {placements.map((item) => (
              <div
                key={item.id}
                className="bah-item absolute"
                title={item.id.replace(/-\d+$/, '').replace(/-/g, ' ')}
                style={{
                  left: `${(item.z / 13.6) * 100}%`,
                  top: `${(item.x / 6.7) * 100}%`,
                  width: `${(item.d / 13.6) * 100}%`,
                  height: `${(item.w / 6.7) * 100}%`,
                  background: item.color,
                  boxShadow: item.y > 0 ? '0 0 0 1px rgba(20,24,18,0.35)' : undefined,
                  transform: item.y > 0 ? 'translate(-6%, -8%)' : undefined,
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="text-center text-sm text-[#5C564C]">7 ft wide · 14 ft long · 4 ft sides · {TRAILER_CUBIC_YARDS} cubic yards</p>
    </div>
  );
}
