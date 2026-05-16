import { useMemo, useState } from "react";

const categoryMeta = {
  ott: { label: "OTT", color: "bg-[#ff8d72]", shape: "rounded-[28%]" },
  shopping: { label: "쇼핑", color: "bg-[#8ddcc4]", shape: "rounded-[38%_22%_42%_24%]" },
  mobile: { label: "통신", color: "bg-[#91b8ff]", shape: "rounded-full" },
  insurance: { label: "보험", color: "bg-[#bda5ff]", shape: "rounded-[42%]" },
  app: { label: "앱", color: "bg-[#ffd56f]", shape: "rounded-[30%]" },
  membership: { label: "멤버십", color: "bg-[#ffacd1]", shape: "rounded-full" },
} as const;

type Category = keyof typeof categoryMeta;

type Dust = {
  id: string;
  name: string;
  amount: number;
  source: string;
  category: Category;
  sleeping?: boolean;
};

const initialDust: Dust[] = [
  {
    id: "video",
    name: "영상 구독",
    amount: 17000,
    source: "카드 반복 결제",
    category: "ott",
  },
  {
    id: "mobile",
    name: "통신비",
    amount: 59000,
    source: "월 정기 납부",
    category: "mobile",
  },
  {
    id: "coffee",
    name: "커피 멤버십",
    amount: 9900,
    source: "앱 구독",
    category: "membership",
  },
];

const detectedDust: Dust[] = [
  {
    id: "music",
    name: "음악 앱",
    amount: 14900,
    source: "카드 반복 결제",
    category: "app",
  },
  {
    id: "shopping",
    name: "쇼핑 멤버십",
    amount: 7890,
    source: "계좌 자동이체",
    category: "shopping",
  },
  {
    id: "insurance",
    name: "생활 보험",
    amount: 32000,
    source: "월 정기 납부",
    category: "insurance",
  },
];

function formatWon(amount: number) {
  return `${amount.toLocaleString("ko-KR")}원`;
}

function DustCharacter({ dust, selected }: { dust: Dust; selected: boolean }) {
  const meta = categoryMeta[dust.category];
  return (
    <div
      className={[
        "relative flex h-28 min-w-0 flex-col items-center justify-center rounded-lg transition",
        selected ? "bg-white/14 ring-1 ring-emerald-200/70" : "bg-transparent",
        dust.sleeping ? "opacity-45" : "opacity-100",
      ].join(" ")}
    >
      <div
        className={[
          "relative h-14 w-16 shadow-[inset_8px_8px_0_rgba(255,255,255,0.22),inset_-9px_-10px_0_rgba(0,0,0,0.1),0_16px_20px_rgba(0,0,0,0.25)]",
          meta.color,
          meta.shape,
        ].join(" ")}
      >
        <span className="absolute right-2 top-2 h-4 w-4 rounded-full bg-white/60" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xs font-black text-slate-800">
          {dust.sleeping ? "-_-" : "•_•"}
        </span>
      </div>
      <strong className="mt-2 max-w-full truncate text-xs">{dust.name}</strong>
      <span className="text-[11px] text-slate-300">{formatWon(dust.amount)}</span>
    </div>
  );
}

export const meta = () => [
  { title: "돈 먹는 먼지" },
  {
    name: "description",
    content: "구독료와 고정비를 귀여운 먼지 캐릭터로 보여주는 Toss 미니앱 MVP",
  },
];

export default function Home() {
  const [dustList, setDustList] = useState<Dust[]>(initialDust);
  const [selectedId, setSelectedId] = useState(initialDust[0].id);
  const [detected, setDetected] = useState(false);

  const selectedDust = dustList.find((dust) => dust.id === selectedId) ?? dustList[0];
  const activeTotal = useMemo(
    () =>
      dustList.reduce(
        (sum, dust) => (dust.sleeping ? sum : sum + dust.amount),
        0,
      ),
    [dustList],
  );
  const sleepingTotal = useMemo(
    () =>
      dustList.reduce(
        (sum, dust) => (dust.sleeping ? sum + dust.amount : sum),
        0,
      ),
    [dustList],
  );

  function detectSubscriptions() {
    const existing = new Set(dustList.map((dust) => dust.id));
    const next = detectedDust.filter((dust) => !existing.has(dust.id));
    if (next.length === 0) return;
    setDustList((current) => [...next, ...current]);
    setSelectedId(next[0].id);
    setDetected(true);
  }

  function sleepSelectedDust() {
    setDustList((current) =>
      current.map((dust) =>
        dust.id === selectedDust.id ? { ...dust, sleeping: true } : dust,
      ),
    );
  }

  return (
    <main className="min-h-screen bg-[#15171b] px-4 py-5 text-white">
      <section className="mx-auto flex min-h-[740px] w-full max-w-[390px] flex-col overflow-hidden rounded-[28px] bg-[#071126] shadow-2xl ring-1 ring-white/10">
        <header className="flex items-center gap-3 px-5 pb-3 pt-5">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[#7c39ff] to-[#b348f3] shadow-lg shadow-violet-950/40">
            <div className="relative h-6 w-7 rounded-[48%_52%_42%_42%] bg-white">
              <span className="absolute left-2 top-2 h-1 w-1 rounded-full bg-violet-600 shadow-[8px_-2px_0_#7c39ff]" />
            </div>
          </div>
          <div>
            <h1 className="text-lg font-black leading-tight">돈 먹는 먼지</h1>
            <p className="text-sm text-slate-400">금융·라이프스타일</p>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-5 pb-24">
          <section className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/10">
            <p className="text-xs font-bold text-slate-300">
              이번 달, 먼지들이 먹은 돈
            </p>
            <div className="mt-2 flex items-end justify-between gap-3">
              <strong className="text-4xl font-black tracking-tight">
                {formatWon(activeTotal)}
              </strong>
              <span className="pb-1 text-right text-xs text-slate-300">
                하루 {formatWon(Math.round(activeTotal / 30))}
              </span>
            </div>
            {sleepingTotal > 0 ? (
              <p className="mt-3 text-sm font-bold text-emerald-200">
                재운 먼지가 {formatWon(sleepingTotal)} 지키고 있어요.
              </p>
            ) : null}
          </section>

          <section className="mt-4 rounded-2xl bg-gradient-to-br from-[#263a69] to-[#142347] p-4 ring-1 ring-white/10">
            <p className="text-xs font-bold text-slate-300">샘플 미리보기</p>
            <h2 className="mt-1 text-xl font-black">내 먼지 샘플 찾기</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              실제 금융정보를 조회하지 않는 데모예요. 제출 전에는 승인된
              연동 방식으로 바꿔요.
            </p>
            <button
              className="mt-4 h-11 w-full rounded-full bg-gradient-to-r from-[#7b5cff] to-[#31d89b] font-black"
              type="button"
              onClick={detectSubscriptions}
            >
              {detected ? "샘플 먼지 확인 완료" : "샘플 먼지 불러오기"}
            </button>
          </section>

          <section className="mt-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black">먼지방</h2>
                <p className="text-sm text-slate-400">
                  귀엽지만 꽤 비싼 먼지들이에요.
                </p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-slate-300">
                {dustList.length}마리
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 rounded-2xl bg-white/7 p-3 ring-1 ring-white/10">
              {dustList.map((dust) => (
                <button
                  key={dust.id}
                  type="button"
                  onClick={() => setSelectedId(dust.id)}
                >
                  <DustCharacter dust={dust} selected={dust.id === selectedId} />
                </button>
              ))}
            </div>
          </section>

          <section className="mt-4 rounded-2xl bg-white/8 p-4 ring-1 ring-white/10">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-400">
                  선택한 먼지
                </p>
                <h2 className="mt-1 text-xl font-black">
                  {selectedDust.name} 먼지
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  {selectedDust.source} · {formatWon(selectedDust.amount)}
                </p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black">
                {categoryMeta[selectedDust.category].label}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                className="h-12 rounded-2xl bg-white text-sm font-black text-slate-950"
                type="button"
                onClick={sleepSelectedDust}
              >
                재우기
              </button>
              <button
                className="h-12 rounded-2xl bg-white/12 text-sm font-black text-white ring-1 ring-white/10"
                type="button"
              >
                해지 순서 보기
              </button>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-400">
              실제 해지는 사용자 동의와 결제수단/가맹점 확인 뒤 연결되는 보조
              흐름으로 처리해요.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
