/* eslint-disable react-hooks/set-state-in-effect */
'use client';
import { useGetProfileQuery, useUpdateProfileMutation } from '@/redux/services/api/auth';
import { useCreateVoucherMutation } from '@/redux/services/api/voucher';
import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';

const segments = ['10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%', '100%', '0', 'Free Ship'];
const angle = 360 / segments.length;

type Props = {
  Profile: ReturnType<typeof useGetProfileQuery>;
  idUser: string;
};
const Rotation = ({ Profile, idUser }: Props) => {
  const [Voucher] = useCreateVoucherMutation();
  const [updateProfile] = useUpdateProfileMutation();
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [idle, setIdle] = useState(true);
  const [prize, setPrize] = useState<string | null>(null);
  const [outOfTurns, setOutOfTurns] = useState(false);
  const rotationRef = useRef(0);
  const [rotationTimes, setRotationTimes] = useState(Profile.data?.rotationTimes ?? 0);

  useEffect(() => {
    setRotationTimes(Profile.data?.rotationTimes ?? 0);
  }, [Profile.data?.rotationTimes]);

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
            className="absolute inset-0 flex items-center justify-center spin-label"
            style={{
              '--label-translate': '-110px',
              transform: `rotate(${mid}deg) translateY(var(--label-translate)) rotate(${-mid}deg)`,
            } as React.CSSProperties}
          >
            <span
              className={`
              font-bold
              text-xs
              md:text-lg
              ${i % 2 === 0 ? 'text-white' : 'text-red-700'}
              text-center
              wrap-break-word
              w-12
              md:w-auto
              spin-label
            `}
              style={{
                wordBreak: 'break-word',
                whiteSpace: 'normal',
              }}
            >
              {item}
            </span>
          </div>
        );
      }),
    []
  );

  const pickPrize = (deg: number) => {
    const normalized = ((deg % 360) + 360) % 360;
    const pointerAngle = (360 - normalized) % 360;
    const idx = Math.floor(pointerAngle / angle) % segments.length;
    return segments[idx];
  };

  const spin = async () => {
    if (spinning) return;
    if (rotationTimes === 0) {
      setOutOfTurns(true);
      return;
    }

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

    setTimeout(async () => {
      setSpinning(false);
      const win = pickPrize(target);
      setPrize(win);

      if (win !== '0' && win !== 'Free Ship') {
        const payload = {
          code: `VOUCHER_${win}`,
          idUser: idUser || '',
          discount: Number(win.replace('%', '')),
          expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        };
        await Voucher(payload);
        await updateProfile({
          id: idUser,
          data: {
            ...Profile.data,
            rotationTimes: (Profile.data?.rotationTimes ) - 1,
          },
        });
      }
    }, 4200);
  };

  return (
    <div className="flex items-center justify-center">
      <div className="absolute top-[calc(50%-160px)] md:top-[calc(50%-220px)] z-30 text-2xl md:text-4xl drop-shadow">🔻</div>
      <div className="absolute w-75 h-75 md:w-105 md:h-105 rounded-full bg-white shadow-2xl" />
      <div className={`${idle ? 'slow-spin' : ''}`}>
        <div
          id="wheel"
          className="relative w-70 h-70 md:w-100 md:h-100 rounded-full overflow-hidden text-xs"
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
          className="md:w-full md:h-full object-cover"
        />
      </button>
      {prize && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl p-6 shadow-xl text-center max-w-sm w-[90%]">
            {prize === '0' ? (
              <>
                <h2 className="text-xl font-bold text-gray-700 mb-2">Chúc bạn may mắn lần sau!</h2>
                <button
                  onClick={() => setPrize(null)}
                  className="mt-4 px-4 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition"
                >
                  Đóng
                </button>
              </>
            ) : prize === 'Free Ship' ? (
              <>
                <h2 className="text-xl font-bold text-green-700 mb-2">Chúc mừng!</h2>
                <p className="text-lg">
                  Bạn được miễn phí vận chuyển
                </p>
                <button
                  onClick={() => setPrize(null)}
                  className="mt-4 px-4 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition"
                >
                  Đóng
                </button>
              </>
            ) : (
              <>
                <h2 className="text-xl font-bold text-red-700 mb-2">Chúc mừng!</h2>
                <p className="text-lg">
                  Bạn đã trúng voucher giảm giá: <span className="font-bold">{prize}</span>
                </p>
                <button
                  onClick={() => setPrize(null)}
                  className="mt-4 px-4 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition"
                >
                  Đóng
                </button>
              </>
            )}
          </div>
        </div>
      )}
      {outOfTurns && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl p-6 shadow-xl text-center max-w-sm w-[90%]">
            <h2 className="text-xl font-bold text-red-700 mb-2">Bạn đã hết lượt quay!</h2>
            <button
              onClick={() => setOutOfTurns(false)}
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
