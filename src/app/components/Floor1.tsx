import svgPaths from "../../imports/svg-gd55q8d204";
const img1RemovebgPreview1 = `${import.meta.env.BASE_URL}mascot-1f3f.png`;
import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { useGoogleSheet, SeatData } from "./useGoogleSheet";
import { useResponsiveScale } from "./useResponsiveScale";
import { useAutoPeriod } from "./useAutoPeriod";

interface Floor1Props {
  onNavigateBack: () => void;
}

type SeatStatus = "none" | "present" | "absent";

const PERIODS = ["1교시", "2교시", "3교시", "4교시"] as const;

import { submitAttendance } from "./submitAttendance";

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <div
      className="relative shrink-0 size-[59.2px] cursor-pointer active:scale-95 transition-transform"
      data-name="Back Button"
      onClick={onClick}
    >
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 59.2 59.2">
        <g data-figma-bg-blur-radius="37" id="Back Button">
          <rect fill="white" fillOpacity="0.7" height="59.2" rx="29.6" width="59.2" />
          <path d={svgPaths.p866af80} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.90286" />
        </g>
        <defs>
          <clipPath id="bgblur_0_21_700_clip_path" transform="translate(37 37)">
            <rect height="59.2" rx="29.6" width="59.2" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function RoundNumberContainer() {
  return (
    <div className="backdrop-blur-[18.5px] bg-[rgba(255,255,255,0.7)] h-full relative rounded-[7.4px] shrink-0" data-name="Round Number Container">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[7.4px] h-full items-center justify-center not-italic px-[18.5px] py-[9.25px] relative text-[18.5px] text-center whitespace-nowrap">
          <p className="font-['NanumSquareOTF_ac:ExtraBold',sans-serif] leading-[normal] relative shrink-0 text-[#0e0c0a]">1</p>
          <div className="flex flex-col font-['NanumSquare:ExtraBold',sans-serif] justify-end leading-[0] opacity-40 relative shrink-0 text-[#1c1c1c]">
            <p className="leading-[normal]">Floor</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimerContainer({ presentCount }: { presentCount: number }) {
  return (
    <div className="backdrop-blur-[18.5px] bg-[rgba(255,255,255,0.7)] content-stretch flex flex-col items-center justify-center p-[9.25px] relative rounded-[7.4px] shrink-0 size-[59.2px]" data-name="Timer Container">
      <p className="font-['NanumSquareOTF_ac:ExtraBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#d10e0e] text-[37px] text-center w-full">{presentCount}</p>
    </div>
  );
}

function RoundTimeInfo({ presentCount }: { presentCount: number }) {
  return (
    <div className="content-stretch flex gap-[7.4px] h-[59.2px] items-center relative shrink-0" data-name="Round&Time Info">
      <RoundNumberContainer />
      <TimerContainer presentCount={presentCount} />
    </div>
  );
}

function Header({ onBack, presentCount }: { onBack: () => void; presentCount: number }) {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full max-w-[1880px]" data-name="Header">
      <BackButton onClick={onBack} />
      <RoundTimeInfo presentCount={presentCount} />
    </div>
  );
}

function LevelBadge() {
  return (
    <div className="bg-[rgba(255,192,19,0.12)] content-stretch flex items-start justify-between px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-[162px]" data-name="LevelBadge">
      <p className="font-['NanumSquare:ExtraBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#ffc013] text-[26.912px] whitespace-nowrap">3학년 학생</p>
    </div>
  );
}

function BadgeContainer() {
  return (
    <div className="content-stretch flex flex-col h-[93px] items-start justify-center px-[20px] py-[24px] relative shrink-0 w-full" data-name="Badge Container">
      <LevelBadge />
    </div>
  );
}

function StateBar({
  selectedPeriod,
  onSelectPeriod,
}: {
  selectedPeriod: number;
  onSelectPeriod: (idx: number) => void;
}) {
  return (
    <div className="content-stretch flex gap-[22px] items-center relative shrink-0 self-start" data-name="State Bar">
      {PERIODS.map((label, idx) => {
        const isSelected = selectedPeriod === idx;
        return (
          <div
            key={label}
            className={`bg-white content-stretch flex h-[65px] items-center py-[8px] relative rounded-[12px] shrink-0 w-[102px] cursor-pointer active:scale-95 transition-all ${
              isSelected ? "pl-[16px] pr-[19px]" : "px-[12px]"
            }`}
            data-name="State_User1"
            onClick={() => onSelectPeriod(idx)}
          >
            {isSelected && (
              <div aria-hidden="true" className="absolute border-2 border-black border-solid inset-0 pointer-events-none rounded-[12px]" />
            )}
            <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Result">
              {isSelected ? (
                <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[25px] text-black text-center">
                  <p className="leading-[1.4]">{label}</p>
                </div>
              ) : (
                <p className="font-['Pretendard:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[25px] text-black text-center">{label}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function isEmptySeat(data?: SeatData): boolean {
  return !data || !data.name?.trim();
}

function Seat({
  seatNumber,
  studentData,
  status,
  onPresent,
  onAbsent,
  disabled,
  blocked,
}: {
  seatNumber: number;
  studentData?: SeatData;
  status: SeatStatus;
  onPresent: () => void;
  onAbsent: () => void;
  disabled?: boolean;
  blocked?: boolean;
}) {
  // 빈 좌석
  if (disabled) {
    return (
      <div
        className="backdrop-blur-[3.469px] bg-[rgba(0,0,0,0.15)] content-stretch flex flex-col gap-[8px] h-[91.379px] items-center overflow-clip pb-[7px] pt-[10.816px] px-[11.935px] relative rounded-[4.476px] shrink-0 w-[104.434px] opacity-40"
        data-name="Seat"
      >
        <div className="content-stretch flex flex-col font-['NanumSquare:ExtraBold',sans-serif] gap-[12.681px] items-center leading-[normal] not-italic relative shrink-0 text-center text-white/60 w-full">
          <p className="relative shrink-0 text-[18px] w-full">{seatNumber}번</p>
          <p className="relative shrink-0 text-[11px] whitespace-nowrap">빈 좌석</p>
        </div>
        <div className="content-stretch flex gap-[2.984px] items-center relative shrink-0 w-full">
          <div className="flex-[1_0_0] h-[19.395px] min-h-px min-w-px relative rounded-[2.984px] bg-[#4e4d4d]/50">
            <div className="flex items-center justify-center size-full">
              <p className="font-['NanumSquare:ExtraBold',sans-serif] text-[9px] text-white/40 whitespace-nowrap">출석</p>
            </div>
          </div>
          <div className="flex-[1_0_0] h-[19.395px] min-h-px min-w-px relative rounded-[2.984px] bg-white/50">
            <div className="flex items-center justify-center size-full">
              <p className="font-['NanumSquare:ExtraBold',sans-serif] text-[9px] text-black/40 whitespace-nowrap">결석</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 음영(불가) 또는 미리 X 처리된 좌석 — 학생 정보는 보이지만 클릭 불가
  if (blocked) {
    return (
      <div
        className="backdrop-blur-[3.469px] bg-[rgba(0,0,0,0.55)] content-stretch flex flex-col gap-[8px] h-[91.379px] items-center overflow-clip pb-[7px] pt-[10.816px] px-[11.935px] relative rounded-[4.476px] shrink-0 w-[104.434px] pointer-events-none select-none"
        data-name="Seat"
      >
        <div className="content-stretch flex flex-col font-['NanumSquare:ExtraBold',sans-serif] gap-[12.681px] items-center leading-[normal] not-italic relative shrink-0 text-center text-white/50 w-full">
          <p className="relative shrink-0 text-[18px] w-full">{seatNumber}번</p>
          <p className="relative shrink-0 text-[11px] whitespace-nowrap">
            {studentData ? `${studentData.studentId} ${studentData.name}` : "—"}
          </p>
        </div>
        <div className="content-stretch flex gap-[2.984px] items-center relative shrink-0 w-full">
          <div className="flex-[1_0_0] h-[19.395px] min-h-px min-w-px relative rounded-[2.984px] bg-[#4e4d4d]/40">
            <div className="flex items-center justify-center size-full">
              <p className="font-['NanumSquare:ExtraBold',sans-serif] text-[9px] text-white/30 whitespace-nowrap">출석</p>
            </div>
          </div>
          <div className="flex-[1_0_0] h-[19.395px] min-h-px min-w-px relative rounded-[2.984px] bg-white/20">
            <div className="flex items-center justify-center size-full">
              <p className="font-['NanumSquare:ExtraBold',sans-serif] text-[9px] text-white/30 whitespace-nowrap">결석</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="backdrop-blur-[3.469px] bg-[rgba(0,0,0,0.42)] content-stretch flex flex-col gap-[8px] h-[91.379px] items-center overflow-clip pb-[7px] pt-[10.816px] px-[11.935px] relative rounded-[4.476px] shrink-0 w-[104.434px]"
      data-name="Seat"
    >
      {/* Alarm Info */}
      <div className="content-stretch flex flex-col font-['NanumSquare:ExtraBold',sans-serif] gap-[12.681px] items-center leading-[normal] not-italic relative shrink-0 text-center text-white w-full" data-name="Alarm Info">
        <p className="relative shrink-0 text-[18px] w-full">{seatNumber}번</p>
        <p className="relative shrink-0 text-[11px] whitespace-nowrap">{studentData ? `${studentData.studentId} ${studentData.name}` : "학번 이름"}</p>
      </div>
      {/* Button Container */}
      <div className="content-stretch flex gap-[2.984px] items-center relative shrink-0 w-full" data-name="Button Container">
        <div
          className={`flex-[1_0_0] h-[19.395px] min-h-px min-w-px relative rounded-[2.984px] cursor-pointer active:scale-95 transition-all ${
            status === "present" ? "bg-[#2ecc71]" : "bg-[#4e4d4d]"
          }`}
          data-name="Next Button Container"
          onClick={onPresent}
        >
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center p-[3.73px] relative size-full">
              <p className="font-['NanumSquare:ExtraBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">출석</p>
            </div>
          </div>
        </div>
        <div
          className={`flex-[1_0_0] h-[19.395px] min-h-px min-w-px relative rounded-[2.984px] cursor-pointer active:scale-95 transition-all ${
            status === "absent" ? "bg-[#e74c3c]" : "bg-white"
          }`}
          data-name="Home Button Container"
          onClick={onAbsent}
        >
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center p-[3.73px] relative size-full">
              <p className={`font-['NanumSquare:ExtraBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[9px] whitespace-nowrap ${
                status === "absent" ? "text-white" : "text-black"
              }`}>결석</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectButtonContainer({ onClick, isSending }: { onClick: () => void; isSending: boolean }) {
  return (
    <div
      className={`bg-[#141414] content-stretch flex h-[50px] items-center justify-center max-w-[260px] overflow-clip p-[6px] relative rounded-[8px] shrink-0 w-[260px] cursor-pointer active:scale-95 transition-all ${
        isSending ? "opacity-60 pointer-events-none" : ""
      }`}
      data-name="Select Button Container"
      onClick={onClick}
    >
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[22px] text-white whitespace-nowrap">
        {isSending ? "전송 중..." : "전송하기"}
      </p>
    </div>
  );
}

function FooterTextContainer() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center justify-center p-[12px] relative rounded-[10px] shadow-[0px_0px_8px_0px_rgba(0,0,0,0.12)] shrink-0" data-name="Footer Text Container">
      <p className="font-['NanumSquare:ExtraBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">늘 학생들을 위해 애써 주셔서 진심으로 감사드립니다.</p>
      <div className="absolute bottom-[3px] h-[18px] left-[-7px] w-[14px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 23">
          <path d={svgPaths.p1e207780} fill="white" />
        </svg>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="content-stretch flex gap-[20px] items-center justify-center relative shrink-0" data-name="Footer">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="h-[48px] relative w-[46px]" data-name="영랑이_얼빡1-removebg-preview 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img1RemovebgPreview1} />
          </div>
        </div>
      </div>
      <FooterTextContainer />
    </div>
  );
}

// 1F 좌석 배치 (2026-2학기 좌석배치도 기준, 총 56석: 1~56번) - 가로/세로 반전
// row1~3: 1~48번 (16열), row5: 49~56번 (드문드문 배치, row4는 통로)
const SEAT_POSITIONS_1F: { num: number; col: number; row: number }[] = [
  { num: 1, col: 1, row: 1 }, { num: 2, col: 2, row: 1 }, { num: 3, col: 3, row: 1 }, { num: 4, col: 4, row: 1 },
  { num: 5, col: 5, row: 1 }, { num: 6, col: 6, row: 1 }, { num: 7, col: 7, row: 1 }, { num: 8, col: 8, row: 1 },
  { num: 9, col: 9, row: 1 }, { num: 10, col: 10, row: 1 }, { num: 11, col: 11, row: 1 }, { num: 12, col: 12, row: 1 },
  { num: 13, col: 13, row: 1 }, { num: 14, col: 14, row: 1 }, { num: 15, col: 15, row: 1 }, { num: 16, col: 16, row: 1 },
  { num: 17, col: 1, row: 2 }, { num: 18, col: 2, row: 2 }, { num: 19, col: 3, row: 2 }, { num: 20, col: 4, row: 2 },
  { num: 21, col: 5, row: 2 }, { num: 22, col: 6, row: 2 }, { num: 23, col: 7, row: 2 }, { num: 24, col: 8, row: 2 },
  { num: 25, col: 9, row: 2 }, { num: 26, col: 10, row: 2 }, { num: 27, col: 11, row: 2 }, { num: 28, col: 12, row: 2 },
  { num: 29, col: 13, row: 2 }, { num: 30, col: 14, row: 2 }, { num: 31, col: 15, row: 2 }, { num: 32, col: 16, row: 2 },
  { num: 33, col: 1, row: 3 }, { num: 34, col: 2, row: 3 }, { num: 35, col: 3, row: 3 }, { num: 36, col: 4, row: 3 },
  { num: 37, col: 5, row: 3 }, { num: 38, col: 6, row: 3 }, { num: 39, col: 7, row: 3 }, { num: 40, col: 8, row: 3 },
  { num: 41, col: 9, row: 3 }, { num: 42, col: 10, row: 3 }, { num: 43, col: 11, row: 3 }, { num: 44, col: 12, row: 3 },
  { num: 45, col: 13, row: 3 }, { num: 46, col: 14, row: 3 }, { num: 47, col: 15, row: 3 }, { num: 48, col: 16, row: 3 },
  { num: 49, col: 1, row: 5 }, { num: 50, col: 2, row: 5 }, { num: 51, col: 3, row: 5 }, { num: 52, col: 5, row: 5 },
  { num: 53, col: 9, row: 5 }, { num: 54, col: 10, row: 5 }, { num: 55, col: 11, row: 5 }, { num: 56, col: 13, row: 5 },
];
// 출입문 위치 (5행, 7열/15열)
const ENTRANCE_POSITIONS_1F: { col: number; row: number }[] = [
  { col: 7, row: 5 },
  { col: 15, row: 5 },
];
const ALL_SEATS = SEAT_POSITIONS_1F.map((p) => p.num); // 총 56개

const GRID_NATURAL_WIDTH = 16 * 104.434 + 15 * 8;
const GRID_NATURAL_HEIGHT = 4 * 91.379 + 24 + 4 * 8;

export default function Floor1({ onNavigateBack }: Floor1Props) {
  const { selectedPeriod, setSelectedPeriod } = useAutoPeriod();
  const [periodStatuses, setPeriodStatuses] = useState<Record<number, Record<number, SeatStatus>>>({
    0: {}, 1: {}, 2: {}, 3: {},
  });
  const [isSending, setIsSending] = useState(false);
  const { data: sheetData, unavailableMap, loading, error } = useGoogleSheet("Weekly(1F)");
  const { scale } = useResponsiveScale({ baseWidth: 1920, baseHeight: 1080 });
  const initializedRef = useRef(false);
  const gridWrapperRef = useRef<HTMLDivElement>(null);
  const [gridScale, setGridScale] = useState(1);

  useLayoutEffect(() => {
    const wrapper = gridWrapperRef.current;
    if (!wrapper || loading) return;
    const availH = wrapper.clientHeight;
    const availW = wrapper.clientWidth;
    const s = Math.min(availH / GRID_NATURAL_HEIGHT, availW / GRID_NATURAL_WIDTH, 1);
    setGridScale(s);
  }, [loading]);

  useEffect(() => {
    if (!loading && !initializedRef.current) {
      initializedRef.current = true;
      const newStatuses: Record<number, Record<number, SeatStatus>> = { 0: {}, 1: {}, 2: {}, 3: {} };
      ALL_SEATS.forEach((seatNum) => {
        const seat = sheetData[seatNum];
        if (isEmptySeat(seat)) return;
        for (let p = 0; p < 4; p++) {
          const val = seat?.periods?.[p] || "";
          if (val === "X") {
            newStatuses[p][seatNum] = "absent";
          } else if (val === "O") {
            newStatuses[p][seatNum] = "present";
          } else {
            newStatuses[p][seatNum] = p === 3 ? "absent" : "present";
          }
        }
      });
      setPeriodStatuses(newStatuses);
      console.log(`[Floor1] 시트 기존 값 반영 완료. ${selectedPeriod + 1}교시 기준 초기화.`);
    }
  }, [loading, sheetData, selectedPeriod, unavailableMap]);

  const currentStatuses = periodStatuses[selectedPeriod] || {};

  // 음영(gray) 셀이거나 시트에 미리 X가 입력된 좌석 → 선택 불가
  const isBlocked = (_seatNum: number): boolean => {
    return false;
  };

  const presentCount = Object.entries(currentStatuses)
    .filter(([seatNum, s]) => s === "present" && !isBlocked(parseInt(seatNum)))
    .length;

  const handlePresent = (num: number) => {
    setPeriodStatuses((prev) => {
      const current = prev[selectedPeriod] || {};
      return {
        ...prev,
        [selectedPeriod]: {
          ...current,
          [num]: current[num] === "present" ? "none" : "present",
        },
      };
    });
  };

  const handleAbsent = (num: number) => {
    setPeriodStatuses((prev) => {
      const current = prev[selectedPeriod] || {};
      return {
        ...prev,
        [selectedPeriod]: {
          ...current,
          [num]: current[num] === "absent" ? "none" : "absent",
        },
      };
    });
  };

  const handleSubmit = async () => {
    setIsSending(true);
    try {
      const allSeats = [...ALL_SEATS].sort((a, b) => a - b);
      const rows = allSeats.map((seatNum) => {
        const status = currentStatuses[seatNum];
        return {
          seatNumber: seatNum,
          value: status === "present" ? "O" : status === "absent" ? "X" : "",
        };
      });

      await submitAttendance({ floor: "1F", period: selectedPeriod, rows });

      alert(`${selectedPeriod + 1}교시 출석 데이터가 전송되었습니다!`);
    } catch (err) {
      console.error("전송 실패:", err);
      alert("전송에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gradient-to-t from-[#ffc013] to-[#fff9e4] flex items-center justify-center" data-name="1F-Wrapper">
      <div
        className="bg-gradient-to-t content-stretch flex flex-col from-[#ffc013] gap-[16px] items-center pb-[14px] pt-[16px] px-[20px] relative w-[1920px] h-[1080px] to-[#fff9e4] origin-center"
        style={{ transform: `scale(${scale})` }}
        data-name="1F"
      >
        <Header onBack={onNavigateBack} presentCount={presentCount} />

        {loading && (
          <div className="flex items-center justify-center flex-1">
            <p className="font-['NanumSquare:ExtraBold',sans-serif] text-[24px] text-[#0e0c0a] animate-pulse">데이터 불러오는 중...</p>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center justify-center flex-1 gap-[16px] px-[40px]">
            <p className="font-['NanumSquare:ExtraBold',sans-serif] text-[22px] text-[#d10e0e]">시트 연결 실패</p>
            <div className="bg-white/80 rounded-[12px] p-[20px] max-w-[600px] w-full">
              <p className="font-['NanumSquare:Bold',sans-serif] text-[16px] text-[#333] whitespace-pre-line">{error}</p>
            </div>
            <p className="font-['NanumSquare:Bold',sans-serif] text-[14px] text-[#888] text-center">
              브라우저 개발자 도구(F12) → Console 탭에서 상세 로그를 확인할 수 있습니다.
            </p>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Content Container */}
            <div
              className="bg-[rgba(255,255,255,0.7)] content-stretch flex flex-col flex-1 items-center max-w-[1880px] relative rounded-[14px] shrink-0 w-full overflow-hidden"
              data-name="Content Container"
            >
              <BadgeContainer />

              {/* Word Container */}
              <div
                className="flex flex-col flex-1 min-h-0 gap-[28px] px-[20px] py-[16px] relative w-full items-center"
                data-name="Word Container"
              >
                <StateBar selectedPeriod={selectedPeriod} onSelectPeriod={setSelectedPeriod} />

                {/* Grid Area - auto-scale to fit */}
                <div ref={gridWrapperRef} className="flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden">
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(16, auto)',
                    gridTemplateRows: 'repeat(3, auto) 24px auto',
                    gap: '8px',
                    transform: `scale(${gridScale})`,
                    transformOrigin: 'center center',
                  }}>
                    {SEAT_POSITIONS_1F.map(({ num, col, row }) => (
                      <div key={num} style={{ gridColumn: col, gridRow: row }}>
                        <Seat
                          seatNumber={num}
                          studentData={sheetData[num]}
                          status={currentStatuses[num] || "none"}
                          onPresent={() => handlePresent(num)}
                          onAbsent={() => handleAbsent(num)}
                          disabled={isEmptySeat(sheetData[num])}
                          blocked={!isEmptySeat(sheetData[num]) && isBlocked(num)}
                        />
                      </div>
                    ))}
                    {ENTRANCE_POSITIONS_1F.map(({ col, row }) => (
                      <div
                        key={`door-${col}-${row}`}
                        style={{ gridColumn: col, gridRow: row }}
                        className="flex items-center justify-center rounded-[4px] border-2 border-black/20 bg-white/30 h-[91.379px] w-[104.434px]"
                      >
                        <p className="font-['Pretendard:SemiBold',sans-serif] text-[14px] text-black/40">출입문</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Select Button Container (전송하기) */}
              <div className="pb-[18px]">
                <SelectButtonContainer onClick={handleSubmit} isSending={isSending} />
              </div>
            </div>

            <Footer />
          </>
        )}
      </div>
    </div>
  );
}