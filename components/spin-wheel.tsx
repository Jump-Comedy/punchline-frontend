import { useEffect, useState, useRef, useCallback } from "react";
import { Prize } from "@models/models";
import { getSpinResultIndex } from "@utils/spin-wheel-prize-picker";
import spinWheelColors, { SpinWheelColors } from "@utils/spin-wheel-colors";
import { isMobile } from "react-device-detect";

type SpinWheelOption = {
  segmentText: string;
  segColor: string;
};
const WHEEL_SLICES = 6;
const allOptions = (): SpinWheelOption[] => [
  { segmentText: "", segColor: "#abcdee" },
  { segmentText: "", segColor: "#abcdef" },
  { segmentText: "", segColor: "#ace5ee" },
  { segmentText: "", segColor: "#b0e0e6" },
  { segmentText: "", segColor: "#a1caf1" },
  { segmentText: "", segColor: "#a4dded" },
];

function getRandomUniqueIntegers(
  total_count: number,
  pick_count: number,
): number[] {
  if (pick_count > total_count) {
    throw new Error("pick_count cannot be greater than total_count");
  }

  const uniqueNumbers = new Set<number>();

  while (uniqueNumbers.size < pick_count) {
    const randomNum = Math.floor(Math.random() * (total_count + 1));
    uniqueNumbers.add(randomNum);
  }

  return Array.from(uniqueNumbers);
}

function generateData(
  prizes: Prize[],
  base_color: SpinWheelColors | null,
): SpinWheelOption[] {
  let lo;
  if (!base_color) {
    lo = allOptions();
  } else {
    lo = spinWheelColors[base_color].map((color) => ({
      segmentText: "",
      segColor: color,
    }));
  }
  let data: SpinWheelOption[] = [];
  for (let i = 0; i < WHEEL_SLICES; i++) {
    // @ts-ignore
    data.push({
      ...lo.shift(),
    });
  }
  const winning_indexes = getRandomUniqueIntegers(
    WHEEL_SLICES - 1,
    prizes.length,
  );
  let prize_label_index = 0;
  for (let i = 0; i < winning_indexes.length; i++) {
    data[winning_indexes[i]].segmentText = prizes[prize_label_index].name;
    prize_label_index++;
  }

  return data;
}

// Custom Canvas Spin Wheel Component
function CanvasSpinWheel({
  segments,
  size = 290,
  onFinished,
  winningIndex,
}: {
  segments: SpinWheelOption[];
  size?: number;
  onFinished: () => void;
  winningIndex: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);
  const animationRef = useRef<number>();

  const drawWheel = useCallback((ctx: CanvasRenderingContext2D, currentRotation: number) => {
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size / 2 - 10;
    const segmentAngle = (2 * Math.PI) / segments.length;

    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(currentRotation);
    ctx.translate(-centerX, -centerY);

    segments.forEach((segment, index) => {
      const startAngle = index * segmentAngle;
      const endAngle = startAngle + segmentAngle;

      // Draw segment
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = segment.segColor;
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw text
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(startAngle + segmentAngle / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#000";
      ctx.font = `bold ${Math.max(12, size / 20)}px Arial`;
      ctx.fillText(segment.segmentText, radius - 15, 5);
      ctx.restore();
    });

    ctx.restore();

    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 15, 0, 2 * Math.PI);
    ctx.fillStyle = "#333";
    ctx.fill();

    // Draw pointer (triangle at top)
    ctx.beginPath();
    ctx.moveTo(centerX - 15, 5);
    ctx.lineTo(centerX + 15, 5);
    ctx.lineTo(centerX, 30);
    ctx.closePath();
    ctx.fillStyle = "#333";
    ctx.fill();
  }, [segments, size]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawWheel(ctx, rotation);
  }, [rotation, drawWheel]);

  const spin = useCallback(() => {
    if (isSpinning || hasSpun) return;
    setIsSpinning(true);

    const segmentAngle = (2 * Math.PI) / segments.length;
    // Calculate target rotation to land on winning segment
    // Pointer is at top (270 degrees or 3π/2), so we need to rotate the winning segment there
    const targetSegmentCenter = winningIndex * segmentAngle + segmentAngle / 2;
    const pointerPosition = -Math.PI / 2; // Top of wheel (270 degrees)
    const baseRotation = pointerPosition - targetSegmentCenter;

    // Add multiple full rotations for effect (5-8 spins)
    const fullRotations = (5 + Math.random() * 3) * 2 * Math.PI;
    const targetRotation = rotation + fullRotations + baseRotation - (rotation % (2 * Math.PI));

    const startTime = Date.now();
    const duration = 5000; // 5 seconds
    const startRotation = rotation;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic for natural deceleration
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentRotation = startRotation + (targetRotation - startRotation) * easeOut;

      setRotation(currentRotation);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setIsSpinning(false);
        setHasSpun(true);
        onFinished();
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  }, [isSpinning, hasSpun, rotation, segments.length, winningIndex, onFinished]);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        style={{ cursor: isSpinning || hasSpun ? "default" : "pointer" }}
        onClick={spin}
      />
      {!hasSpun && !isSpinning && (
        <button
          onClick={spin}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold"
        >
          SPIN
        </button>
      )}
      {isSpinning && (
        <p className="text-lg font-semibold">Spinning...</p>
      )}
    </div>
  );
}

export default function SpinWheel({
  winning_prize_id,
  onGameComplete,
  config,
  prizes,
}: {
  winning_prize_id?: number;
  config: Record<string, any>;
  onGameComplete: () => void;
  prizes: Prize[];
}) {
  const [data, setData] = useState<SpinWheelOption[]>([]);
  const [spinResultIndex, setSpinResultIndex] = useState<number>();

  useEffect(() => {
    const gen_data = generateData(
      prizes,
      config.fields?.base_color?.value ? config.fields.base_color.value : null,
    );

    setSpinResultIndex(
      getSpinResultIndex(structuredClone(gen_data), winning_prize_id, prizes),
    );
    const losing_labels = config.fields?.losing_labels?.value
      ? config.fields.losing_labels.value
      : null;
    if (losing_labels !== null) {
      const losing_labels_options = losing_labels.split(/\n/);
      let losing_labels_index = 0;
      for (let i = 0; i < gen_data.length; i++) {
        if (
          gen_data[i].segmentText === "" &&
          losing_labels_options.length - 1 >= losing_labels_index
        ) {
          gen_data[i].segmentText = losing_labels_options[losing_labels_index];
          losing_labels_index++;
        }
      }
    }
    for (let i = 0; i < gen_data.length; i++) {
      if (gen_data[i].segmentText == "") {
        gen_data[i].segmentText = "Sorry!";
      }
    }

    setData(gen_data);
  }, []);

  if (!data || data.length === 0 || spinResultIndex === undefined)
    return <div>Loading...</div>;

  return (
    <div className={"flex flex-col gap-8"}>
      <CanvasSpinWheel
        size={isMobile ? 250 : 290}
        segments={data}
        winningIndex={spinResultIndex}
        onFinished={() => {
          onGameComplete();
        }}
      />
    </div>
  );
}
