import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  LayoutChangeEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/**
 * Datenpunkt: z.B. je Verkauf / je Event
 * - date: ISO string ("2025-12-31") oder Date
 * - revenue: Umsatz dieses Events
 * - count: 1 (oder Anzahl), falls du pro Event/Verkauf speicherst
 */
export type SalesPoint = {
  date: string | Date;
  revenue: number;
  count: number;
};

type Timeframe = "week" | "month";
type Metric = "revenue" | "count";

/** --------- Theme --------- */
const colors = {
  bg: "#0B0B0D",
  card: "#141417",
  cardBorder: "#232328",

  text: "#F3F3F4",
  subtext: "rgba(243,243,244,0.72)",
  muted: "rgba(243,243,244,0.52)",

  accent: "#BBC553",
  accentSoft: "rgba(203, 238, 169, 0.18)",

  tooltipBg: "rgba(255,255,255,0.10)",
  tooltipBorder: "rgba(255,255,255,0.14)",

  pillBg: "rgba(255,255,255,0.06)",
  pillActiveBg: "rgba(255,255,255,0.14)",
};

const BAR_MAX_H = 140;
const BAR_SLOT_H = 170;
const BAR_GAP = 10;

/** --------- Helpers (Date) --------- */
const pad2 = (n: number) => (n < 10 ? `0${n}` : `${n}`);

function toDate(d: string | Date) {
  const x = d instanceof Date ? new Date(d) : new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function startOfWeek(date: Date, weekStartsOn: 0 | 1 = 1) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay(); // 0=Sun..6=Sat
  const diff = (day < weekStartsOn ? 7 : 0) + day - weekStartsOn;
  d.setDate(d.getDate() - diff);
  return d;
}

function addDays(date: Date, days: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function startOfMonth(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(1);
  return d;
}

function addMonths(date: Date, months: number) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

function isoDayKey(d: Date) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function isoMonthKey(d: Date) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`;
}

function noBreak(s: string) {
  return s.replace(/\s/g, "\u00A0"); // NBSP
}

function formatCurrencyEUR(value: number) {
  try {
    return new Intl.NumberFormat("de-AT", {
      style: "currency",
      currency: "EUR",
    }).format(value);
  } catch {
    return `${Math.round(value * 100) / 100} €`;
  }
}

function formatCompactNumber(value: number) {
  try {
    return new Intl.NumberFormat("de-AT", { notation: "compact" }).format(
      value
    );
  } catch {
    return `${value}`;
  }
}

function formatWeekdayLabel(d: Date) {
  try {
    const s = new Intl.DateTimeFormat("de-AT", { weekday: "short" }).format(d);
    return s.replace(".", "");
  } catch {
    const map = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
    return map[d.getDay()];
  }
}

function formatMonthLabel(d: Date) {
  try {
    const s = new Intl.DateTimeFormat("de-AT", { month: "short" }).format(d);
    return s.replace(".", "");
  } catch {
    const map = [
      "Jan",
      "Feb",
      "Mär",
      "Apr",
      "Mai",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Okt",
      "Nov",
      "Dez",
    ];
    return map[d.getMonth()];
  }
}

function formatRangeLabel(dates: Date[], timeframe: Timeframe) {
  if (!dates.length) return "";
  const first = dates[0];
  const last = dates[dates.length - 1];

  try {
    if (timeframe === "week") {
      const a = new Intl.DateTimeFormat("de-AT", {
        day: "2-digit",
        month: "short",
      }).format(first);
      const b = new Intl.DateTimeFormat("de-AT", {
        day: "2-digit",
        month: "short",
      }).format(last);
      return `${a} – ${b}`;
    }
    const a = new Intl.DateTimeFormat("de-AT", {
      month: "short",
      year: "numeric",
    }).format(first);
    const b = new Intl.DateTimeFormat("de-AT", {
      month: "short",
      year: "numeric",
    }).format(last);
    return `${a} – ${b}`;
  } catch {
    return "";
  }
}

/** --------- Aggregation --------- */
function buildAggregates(points: SalesPoint[]) {
  const byDay = new Map<string, { revenue: number; count: number }>();
  const byMonth = new Map<string, { revenue: number; count: number }>();

  for (const p of points) {
    const d = toDate(p.date);
    const dayKey = isoDayKey(d);
    const monthKey = isoMonthKey(d);

    const dayAgg = byDay.get(dayKey) ?? { revenue: 0, count: 0 };
    dayAgg.revenue += p.revenue;
    dayAgg.count += p.count;
    byDay.set(dayKey, dayAgg);

    const monthAgg = byMonth.get(monthKey) ?? { revenue: 0, count: 0 };
    monthAgg.revenue += p.revenue;
    monthAgg.count += p.count;
    byMonth.set(monthKey, monthAgg);
  }

  return { byDay, byMonth };
}

/** --------- Pager (Swipe left/right) --------- */
function clampToZeroMax(offset: number) {
  return Math.min(offset, 0); // 0 = current, negative = past
}

type PeriodPagerProps = {
  offset: number;
  onChangeOffset: (next: number) => void;
  canGoNext: boolean;
  renderPage: (offsetForPage: number) => React.ReactNode;
};

function PeriodPager({
  offset,
  onChangeOffset,
  canGoNext,
  renderPage,
}: PeriodPagerProps) {
  const scrollRef = useRef<ScrollView>(null);
  const [pageWidth, setPageWidth] = useState(0);

  const offsets = useMemo(() => {
    const prev = offset - 1;
    const current = offset;

    if (canGoNext) {
      const next = offset + 1;
      return [prev, current, next];
    }

    return [prev, current];
  }, [offset, canGoNext]);

  const onContainerLayout = useCallback(
    (e: LayoutChangeEvent) => {
      const w = Math.floor(e.nativeEvent.layout.width);
      if (w && w !== pageWidth) {
        setPageWidth(w);
        requestAnimationFrame(() => {
          scrollRef.current?.scrollTo({ x: w, animated: false });
        });
      }
    },
    [pageWidth]
  );

  const onMomentumEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!pageWidth) return;
      const x = e.nativeEvent.contentOffset.x;
      const idx = Math.round(x / pageWidth);

      if (idx === 0) onChangeOffset(offset - 1);
      else if (idx === 2 && canGoNext)
        onChangeOffset(clampToZeroMax(offset + 1));

      requestAnimationFrame(() => {
        scrollRef.current?.scrollTo({ x: pageWidth, animated: false });
      });
    },
    [pageWidth, offset, onChangeOffset, canGoNext]
  );

  return (
    <View onLayout={onContainerLayout}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumEnd}
        nestedScrollEnabled
        contentOffset={{ x: pageWidth, y: 0 }}
      >
        {offsets.map((o) => (
          <View key={String(o)} style={{ width: pageWidth }}>
            {renderPage(o)}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

/** --------- Main Screen --------- */
export default function StatsBarChartScreen() {
  // Demo-Daten (ersetzen durch echte Daten)
  const demoPoints: SalesPoint[] = useMemo(() => {
    const out: SalesPoint[] = [];
    const today = new Date();
    for (let i = 0; i < 240; i++) {
      const d = addDays(today, -i);
      const count = Math.random() < 0.55 ? 1 : 0;
      const revenue = count ? 8000 + Math.random() * 22000 : 0;
      out.push({ date: d, revenue, count });
    }
    return out;
  }, []);

  const { byDay, byMonth } = useMemo(
    () => buildAggregates(demoPoints),
    [demoPoints]
  );

  const [timeframe, setTimeframe] = useState<Timeframe>("month");
  const [metric, setMetric] = useState<Metric>("revenue");
  const [weekOffset, setWeekOffset] = useState(0);
  const [monthOffset, setMonthOffset] = useState(0);

  const offset = timeframe === "week" ? weekOffset : monthOffset;
  const setOffset = timeframe === "week" ? setWeekOffset : setMonthOffset;
  const canGoNext = offset < 0;

  const makeDates = useCallback(
    (offsetForPage: number) => {
      if (timeframe === "week") {
        const base = startOfWeek(new Date(), 1);
        const start = addDays(base, offsetForPage * 7);
        return Array.from({ length: 7 }, (_, i) => addDays(start, i));
      }
      const end = addMonths(startOfMonth(new Date()), offsetForPage);
      const start = addMonths(end, -6);
      return Array.from({ length: 7 }, (_, i) => addMonths(start, i));
    },
    [timeframe]
  );

  const getValueForDate = useCallback(
    (d: Date) => {
      if (timeframe === "week") {
        const agg = byDay.get(isoDayKey(d)) ?? { revenue: 0, count: 0 };
        return metric === "revenue" ? agg.revenue : agg.count;
      }
      const agg = byMonth.get(isoMonthKey(d)) ?? { revenue: 0, count: 0 };
      return metric === "revenue" ? agg.revenue : agg.count;
    },
    [timeframe, metric, byDay, byMonth]
  );

  const renderBarsPage = useCallback(
    (offsetForPage: number) => {
      const dates = makeDates(offsetForPage);
      const values = dates.map(getValueForDate);
      const max = Math.max(...values, 1);
      const total = values.reduce((a, b) => a + b, 0);

      return (
        <ChartCard
          timeframe={timeframe}
          metric={metric}
          dates={dates}
          values={values}
          max={max}
          total={total}
        />
      );
    },
    [makeDates, getValueForDate, timeframe, metric]
  );

  const onPrev = () => setOffset((x) => x - 1);
  const onNext = () => setOffset((x) => clampToZeroMax(x + 1));

  function getTotalForCurrentPeriod() {
    const dates = makeDates(offset);
    return dates.map(getValueForDate).reduce((a, b) => a + b, 0);
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={styles.screen}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topRow}>
          <View>
            <Text style={styles.title}>
              {metric === "revenue" ? "Total Umsatz" : "Total Verkäufe"}
            </Text>
            <Text style={styles.bigNumber}>
              {metric === "revenue"
                ? formatCurrencyEUR(getTotalForCurrentPeriod())
                : formatCompactNumber(getTotalForCurrentPeriod())}
            </Text>
          </View>

          <View style={styles.pillsCol}>
            <Segmented
              value={timeframe}
              options={[
                { label: "Woche", value: "week" },
                { label: "Monate", value: "month" },
              ]}
              onChange={(v) => setTimeframe(v as Timeframe)}
            />
            <View style={{ height: 8 }} />
            <Segmented
              value={metric}
              options={[
                { label: "Umsatz", value: "revenue" },
                { label: "Verkäufe", value: "count" },
              ]}
              onChange={(v) => setMetric(v as Metric)}
            />
          </View>
        </View>

        <View style={styles.navRow}>
          <Pressable style={styles.navBtn} onPress={onPrev}>
            <Text style={styles.navText}>‹</Text>
          </Pressable>

          <Text style={styles.rangeText}>
            {formatRangeLabel(makeDates(offset), timeframe)}
          </Text>

          <Pressable
            style={[styles.navBtn, !canGoNext && styles.navBtnDisabled]}
            onPress={onNext}
            disabled={!canGoNext}
          >
            <Text
              style={[styles.navText, !canGoNext && styles.navTextDisabled]}
            >
              ›
            </Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <PeriodPager
            offset={offset}
            onChangeOffset={setOffset}
            canGoNext={canGoNext}
            renderPage={renderBarsPage}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/** --------- Chart UI --------- */
function ChartCard({
  timeframe,
  metric,
  dates,
  values,
  max,
  total,
}: {
  timeframe: Timeframe;
  metric: Metric;
  dates: Date[];
  values: number[];
  max: number;
  total: number;
}) {
  // Default: rechter Balken aktiv, aber klickbar
  const [selectedIndex, setSelectedIndex] = useState<number>(
    Math.max(values.length - 1, 0)
  );

  // Für Tooltip-Positionierung
  const [chartWidth, setChartWidth] = useState(0);
  const [tooltipWidth, setTooltipWidth] = useState(0);

  useEffect(() => {
    setSelectedIndex(Math.max(values.length - 1, 0));
  }, [timeframe, metric, values.length]);

  const selectedValue = values[selectedIndex] ?? 0;

  // ✅ Hier bewusst NICHT compact, damit es wie in deinem Screenshot aussieht
  const tooltipText = noBreak(
    metric === "revenue"
      ? formatCurrencyEUR(selectedValue)
      : `${Math.round(selectedValue)} Verkäufe`
  );

  const n = Math.max(values.length, 1);
  const slotW = chartWidth > 0 ? (chartWidth - BAR_GAP * (n - 1)) / n : 0;

  const barH = Math.round(
    ((values[selectedIndex] ?? 0) / Math.max(max, 1)) * BAR_MAX_H
  );
  const bottom = Math.max(
    12,
    Math.min(BAR_SLOT_H - 30, Math.max(6, barH) + 14)
  );

  const centerX = slotW > 0 ? selectedIndex * (slotW + BAR_GAP) + slotW / 2 : 0;

  const left = (() => {
    if (!chartWidth || !tooltipWidth) return 0;
    const raw = centerX - tooltipWidth / 2;
    const clamped = Math.max(0, Math.min(raw, chartWidth - tooltipWidth));
    return clamped;
  })();

  return (
    <View style={{ paddingHorizontal: 14, paddingVertical: 14 }}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardHeaderTitle}>
          {metric === "revenue" ? "Umsatz" : "Verkäufe"}
        </Text>
        <Text style={styles.cardHeaderValue}>
          {metric === "revenue"
            ? formatCurrencyEUR(total)
            : formatCompactNumber(total)}
        </Text>
      </View>

      <View>
        {/* Container misst die Breite für Tooltip-Clamp */}
        <View
          style={styles.barsContainer}
          onLayout={(e) =>
            setChartWidth(Math.floor(e.nativeEvent.layout.width))
          }
        >
          {/* Tooltip Overlay: pointerEvents none => Balken bleiben klickbar */}
          <View pointerEvents="none" style={styles.tooltipOverlay}>
            <View
              style={[styles.tooltip, { left, bottom }]}
              onLayout={(e) =>
                setTooltipWidth(Math.ceil(e.nativeEvent.layout.width))
              }
            >
              <Text
                style={styles.tooltipText}
                numberOfLines={1}
                ellipsizeMode="clip"
              >
                {tooltipText}
              </Text>
            </View>
          </View>

          <View style={styles.barsRow}>
            {dates.map((d, i) => {
              const v = values[i];
              const h = Math.round((v / Math.max(max, 1)) * BAR_MAX_H);
              const isActive = i === selectedIndex;

              const label =
                timeframe === "week"
                  ? formatWeekdayLabel(d)
                  : formatMonthLabel(d);

              return (
                <Pressable
                  key={i}
                  style={styles.barWrap}
                  onPress={() => setSelectedIndex(i)}
                  hitSlop={10}
                >
                  <View style={styles.barSlot}>
                    <View
                      style={[
                        styles.bar,
                        { height: Math.max(6, h) },
                        isActive ? styles.barActive : styles.barInactive,
                      ]}
                    />
                  </View>

                  <Text
                    style={[styles.barLabel, isActive && styles.barLabelActive]}
                    numberOfLines={1}
                  >
                    {label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>
    </View>
  );
}

function Segmented({
  value,
  options,
  onChange,
}: {
  value: string;
  options: { label: string; value: string }[];
  onChange: (v: string) => void;
}) {
  return (
    <View style={styles.segment}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={[styles.segmentItem, active && styles.segmentItemActive]}
          >
            <Text
              style={[styles.segmentText, active && styles.segmentTextActive]}
              numberOfLines={1}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** --------- Styles --------- */
const styles = StyleSheet.create({
  screen: {
    gap: 14,
  },

  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  title: { fontSize: 14, color: colors.subtext },
  bigNumber: {
    fontSize: 25,
    fontWeight: "800",
    color: colors.text,
  },

  pillsCol: { alignItems: "flex-end" },

  navRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  rangeText: { fontSize: 13, color: colors.muted },

  navBtn: {
    width: 38,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.cardBorder,
    backgroundColor: colors.pillBg,
  },
  navBtnDisabled: { opacity: 0.35 },
  navText: {
    fontSize: 22,
    lineHeight: 22,
    fontWeight: "800",
    color: colors.text,
  },
  navTextDisabled: { color: colors.muted },

  card: {
    borderRadius: 18,
    backgroundColor: colors.card,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.cardBorder,
    overflow: "hidden",
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
  },
  cardHeaderTitle: { fontSize: 14, color: colors.subtext, fontWeight: "700" },
  cardHeaderValue: { fontSize: 14, fontWeight: "800", color: colors.text },

  barsContainer: {
    position: "relative",
    width: "100%",
  },

  tooltipOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: BAR_SLOT_H,
    zIndex: 100,
    elevation: 100,
  },

  tooltip: {
    position: "absolute",
    borderRadius: 16,
    backgroundColor: colors.tooltipBg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.tooltipBorder,
    zIndex: 200,
    elevation: 200,
  },
  tooltipText: {
    fontSize: 12,
    fontWeight: "900",
    color: colors.text,
    includeFontPadding: false,
  },

  barsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: BAR_GAP,
  },

  barWrap: { flex: 1, alignItems: "center" },

  barSlot: {
    height: BAR_SLOT_H,
    width: "100%",
    alignItems: "center",
    justifyContent: "flex-end",
    overflow: "visible",
  },

  bar: {
    width: "56%",
    borderRadius: 14,
  },
  barInactive: { backgroundColor: colors.accentSoft },
  barActive: {
    backgroundColor: colors.accent,
    shadowColor: colors.accent,
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 7,
  },

  barLabel: {
    fontSize: 12,
    color: colors.muted,
    fontWeight: "700",
  },
  barLabelActive: { color: colors.text, fontWeight: "900" },

  segment: {
    flexDirection: "row",
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.cardBorder,
    backgroundColor: colors.pillBg,
  },
  segmentItem: { paddingHorizontal: 10, paddingVertical: 7, borderRadius: 11 },
  segmentItemActive: { backgroundColor: colors.pillActiveBg },
  segmentText: { fontSize: 12, fontWeight: "800", color: colors.muted },
  segmentTextActive: { color: colors.text },
});
