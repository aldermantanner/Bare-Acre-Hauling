import type { Placement } from './loadItems';

/** Top-down 7×14 trailer. Used on phones and until the 3D view is ready. */
export function TrailerStage({ placements }: { placements: Placement[] }) {
  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="relative px-4 py-6">
        <div className="absolute right-[16%] top-1 h-5 w-5 rounded-full border-4 border-[#2c332f] bg-[#1c211e]" aria-hidden="true" />
        <div className="absolute right-[28%] top-1 h-5 w-5 rounded-full border-4 border-[#2c332f] bg-[#1c211e]" aria-hidden="true" />
        <div className="absolute bottom-1 right-[16%] h-5 w-5 rounded-full border-4 border-[#2c332f] bg-[#1c211e]" aria-hidden="true" />
        <div className="absolute bottom-1 right-[28%] h-5 w-5 rounded-full border-4 border-[#2c332f] bg-[#1c211e]" aria-hidden="true" />
        <div className="relative aspect-[2/1] bg-[#5c6560] shadow-[inset_0_0_0_9px_#2a312c]">
          <div className="absolute inset-y-[9px] right-[9px] w-1 bg-[#d7c4a4]" aria-hidden="true" />
          <div className="absolute inset-[9px] overflow-hidden">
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
      <p className="text-center text-sm text-[#5C564C]">7 ft wide · 14 ft long · 4 ft sides · about 14.5 cubic yards</p>
    </div>
  );
}
