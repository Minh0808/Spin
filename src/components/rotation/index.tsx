'use client';
import Image from 'next/image';
import { useMemo, useRef, useState } from 'react';

const segments = ['50k', '100k', '200k', '500k', '1tr', '2tr', '5tr', '10tr', '50tr', '100tr', '500tr', '1 tỷ'];
const angle = 360 / segments.length;

const Rotation = () => {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [idle, setIdle] = useState(true);
  const [prize, setPrize] = useState<string | null>(null);
  const rotationRef = useRef(0);

  const gradient = useMemo(() => {
    return segments
      .map((_, i) => {
        const start = i * angle;
        const end = (i + 1) * angle;
        const color = i % 2 === 0 ? '#b50014' : '#ffffff';
        return `${color} ${start}deg ${end}deg`;
      })
      .join(', ');
  }, []);

  const labels = useMemo(
    () =>
      segments.map((item, i) => {
        const mid = i * angle + angle / 2;
        return (
          <div
            key={i}
            className="absolute inset-0 flex items-center justify-center"
            style={{
              transform: `rotate(${mid}deg) translateY(-140px) rotate(${-mid}deg)`,
            }}>
            <span className={`text-lg font-bold ${i % 2 === 0 ? 'text-white' : 'text-red-700'}`}>{item}</span>
          </div>
        );
      }),
    []
  );

  const pickPrize = (deg: number) => {
    const normalized = ((deg % 360) + 360) % 360; // 0-359
    const pointerAngle = (360 - normalized) % 360; // vì bánh xe quay, kim đứng yên
    const idx = Math.floor(pointerAngle / angle) % segments.length;
    return segments[idx];
  };

  const spin = () => {
    if (spinning) return;

    const wheel = document.getElementById('wheel');
    if (!wheel) return;

    setPrize(null);
    setSpinning(true);
    setIdle(false);
    wheel.classList.remove('slow-spin');
    wheel.getBoundingClientRect();

    const extra = 360 * 8 + Math.random() * 360;
    const target = rotationRef.current + extra;

    rotationRef.current = target;
    setRotation(target);

    setTimeout(() => {
      setSpinning(false);
      const win = pickPrize(target);
      setPrize(win);
    }, 4200);
  };

  return (
    <div className="flex items-center justify-center">
      <div className="absolute top-[calc(50%-220px)] z-30 text-4xl drop-shadow">🔻</div>
      <div className="absolute w-105 h-105 rounded-full bg-white shadow-2xl" />
      <div className={`${idle ? 'slow-spin' : ''}`}>
        <div
          id="wheel"
          className="relative w-100 h-100 rounded-full overflow-hidden"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'transform 4.2s cubic-bezier(0.2, 0.6, 0.1, 1)' : undefined,
            background: `radial-gradient(circle at center, #ffebeb 0 4%, transparent 4%), 
            conic-gradient(${gradient})`,
          }}
        >
          {labels}
        </div>
      </div>

      <button
        onClick={spin}
        className="absolute z-40 w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white active:scale-95 transition"
        aria-label="Spin">
        <Image
          src="https://vongquaymayman.co/wp-content/themes/twentytwentythree-child/assets/buttons/tet.jpg"
          alt="Spin"
          loading="eager"
          width={96}
          height={96}
          className="w-full h-full object-cover"
        />
      </button>

      {/* Modal thông báo trúng thưởng */}
      {prize && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl p-6 shadow-xl text-center max-w-sm w-[90%]">
            <h2 className="text-xl font-bold text-red-700 mb-2">Chúc mừng!</h2>
            <p className="text-lg">
              Bạn trúng: <span className="font-bold">{prize}</span>
            </p>
            <button
              onClick={() => setPrize(null)}
              className="mt-4 px-4 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition"
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Rotation;
