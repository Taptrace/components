'use client';
// Roll back the batch and check existing contacts remain.
export type Values = Record<string, string>;
type Option = [string, string, string?, boolean?];
type Block = {
  kind: "pick" | "tabs" | "input" | "range" | "line" | "notice" | "meter";
  key: string;
  label: string;
  value?: string;
  items?: Option[];
  bounds?: number[];
};
export type Page = {
  slug: string;
  name: string;
  task: string;
  action: string;
  blocks: Block[];
  error?: string;
};
export type Scene = { hero: string; caption: string; pages: Page[] };
export type Story = {
  id: string;
  name: string;
  group: string;
  ink: string;
  accent: string;
  icon: string;
  why: string;
  init: Values;
  view: (v: Values) => Scene;
};
function pick(key: string, label: string, ...items: Option[]): Block {
  return { kind: "pick", key, label, items };
}
function tabs(key: string, label: string, ...labels: string[]): Block {
  return { kind: "tabs", key, label, items: labels.map((l) => [l, l]) };
}
function field(key: string, label: string): Block {
  return { kind: "input", key, label };
}
function range(
  key: string,
  label: string,
  min: number,
  max: number,
  step = 1,
): Block {
  return { kind: "range", key, label, bounds: [min, max, step] };
}
function line(label: string, value: string): Block {
  return { kind: "line", key: "", label, value };
}
function note(label: string): Block {
  return { kind: "notice", key: "", label };
}
function meter(label: string, value: number): Block {
  return {
    kind: "meter",
    key: "",
    label,
    value: String(Math.min(100, Math.max(0, value))),
  };
}
function page(
  slug: string,
  name: string,
  task: string,
  action: string,
  blocks: Block[],
  error = "",
): Page {
  return { slug, name, task, action, blocks, error };
}
const cash = (n: number) => "$" + n.toFixed(2);
const clock = (m: number) =>
  [Math.floor(((m + 1440) % 1440) / 60), (m + 1440) % 60]
    .map((v) => String(v).padStart(2, "0"))
    .join(":");


const imports: Story = {
  id: "imports",
  name: "Contact import",
  group: "Productivity",
  ink: "#183c35",
  accent: "#a2eed0",
  icon: "grid",
  why: "Count new and updated records separately and let the operator restore the previous batch.",
  init: {
    email: "Address",
    name: "Person",
    dupe: "Skip",
    bad: "Exclude",
    undo: "Keep",
  },
  view(v) {
    const rows = [
        ["Anya", "anya@example.com"],
        ["Bo", "bo@example.com"],
        ["Bo N", "bo@example.com"],
        ["Mio", "missing"],
      ],
      update = v.dupe === "Update",
      back = v.undo === "Roll back";
    return {
      hero: "4 rows",
      caption: "contacts.csv · sample file",
      pages: [
        page(
          "map",
          "Map CSV columns",
          "Try assigning the same column twice.",
          "Inspect matches",
          [
            tabs("name", "Display name", "Person", "Address"),
            tabs("email", "Email field", "Person", "Address"),
            line("First contact", rows[0][v.email === "Address" ? 1 : 0]),
          ],
          v.email === v.name
            ? "Choose different columns."
            : v.email !== "Address"
              ? "The first email is not an address."
              : "",
        ),
        page(
          "merge",
          "Resolve duplicate email",
          "Decide which record to retain for Bo.",
          "Validate rows",
          [
            line("Row 2", rows[1][0]),
            line("Row 3", rows[2][0]),
            tabs("dupe", "Repeated email", "Skip", "Update"),
            line("Retain", update ? "Bo N" : "Bo"),
          ],
        ),
        page(
          "validate",
          "Inspect invalid rows",
          "Exclude the missing email before importing.",
          "Import two contacts",
          [
            line("Row 4 · Mio", "Missing email"),
            tabs("bad", "Invalid row", "Exclude", "Stop"),
            meter("Valid rows · 3 of 4", 75),
            line("Unique contacts", "2"),
          ],
          v.bad === "Stop"
            ? "Import stopped. Exclude the invalid row to proceed."
            : "",
        ),
        page(
          "undo",
          "Reverse an import",
          "Roll back the batch and check existing contacts remain.",
          "Apply decision",
          [
            tabs("undo", "Batch 182", "Keep", "Roll back"),
            line("Contacts before", "24"),
            line("Added", back ? "0" : "2"),
            line("Directory", back ? "24" : "26"),
            note(
              back
                ? "Anya and " + (update ? "Bo N" : "Bo") + " will be removed."
                : "Mio was excluded.",
            ),
          ],
        ),
      ],
    };
  },
};

import { useState, useRef } from "react";

export type Props = {
  story: Story;
  start?: number;
  onFinish?: (values: Values) => Promise<void>;
};
export function useJourney({ story, start = 0, onFinish }: Props) {
  const [v, change] = useState(story.init),
    [index, go] = useState(start),
    [busy, wait] = useState(false),
    [failed, setFail] = useState(false);
  const guard = useRef(false);
  const scene = story.view(v),
    done = index === 4,
    step = scene.pages[Math.min(index, 3)];
  const set = (key: string, value: string) => {
    if (guard.current) return;
    setFail(false);
    change((prev) => ({ ...prev, [key]: value }));
  };
  const back = () => {
    if (!guard.current) {
      setFail(false);
      go((i) => Math.max(0, i - 1));
    }
  };
  const blocking = scene.pages.slice(0, index + 1).find((s) => s.error)?.error;
  const move = async () => {
    if (guard.current) return;
    if (done) {
      change(story.init);
      go(0);
      return;
    }
    if (blocking) return;
    if (index < 3) {
      go(index + 1);
      return;
    }
    guard.current = true;
    wait(true);
    setFail(false);
    try {
      await onFinish?.({ ...v });
      go(4);
    } catch {
      setFail(true);
    } finally {
      guard.current = false;
      wait(false);
    }
  };
  const label = busy
    ? "Saving…"
    : done
      ? "Start again"
      : failed
        ? "Retry"
        : step.action;
  return {
    story,
    v,
    index,
    step,
    done,
    busy,
    set,
    move,
    back,
    label,
    scene,
    blocking,
    problem: failed ? "Couldn’t save. Your choices are still here." : blocking,
  };
}
export function readable(key: string, val: string) {
  return key === "bed"
    ? [Math.floor((+val % 1440) / 60), +val % 60]
        .map((n) => String(n).padStart(2, "0"))
        .join(":")
    : val;
}

import { useEffect, useRef as refOf } from "react";
import {
  Text,
  View,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  useColorScheme,
  AccessibilityInfo,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

function Journey(props: Props) {
  const j = useJourney(props),
    { step, scene, v, set, story, done } = j,
    dark = useColorScheme() === "dark";
  const ink = dark ? "#f7f8ff" : "#14232c",
    paper = dark ? "#14171c" : "#fff",
    edge = dark ? "#3b4550" : "#dce3e6",
    soft = dark ? "#242a34" : "#f0f4f5";
  const scroll = refOf<React.ComponentRef<typeof ScrollView>>(null);
  const { width } = useWindowDimensions();
  useEffect(() => {
    scroll.current?.scrollTo({ y: 0, animated: false });
    AccessibilityInfo.announceForAccessibility(done ? "Complete" : step.name);
  }, [step.name, done]);
  function button(
    id: string,
    label: string,
    press: () => void,
    disabled = false,
    selected?: boolean,
    detail?: string,
    fill = false,
    grow = false,
    accessibilityLabel?: string,
  ) {
    return (
      <Pressable
        key={id}
        accessibilityRole="button"
        accessibilityLabel={
          accessibilityLabel || [label, detail].filter(Boolean).join(", ")
        }
        disabled={disabled || j.busy}
        accessibilityState={{ disabled: disabled || j.busy, selected }}
        onPress={press}
        style={({ pressed }) => [
          s.button,
          {
            borderColor: fill ? "transparent" : selected ? ink : edge,
            flexGrow: grow ? 1 : 0,
            backgroundColor: fill
              ? dark
                ? story.accent
                : story.ink
              : selected
                ? soft
                : paper,
            opacity: disabled || j.busy ? 0.5 : pressed ? 0.7 : 1,
          },
        ]}
      >
        <Text
          style={{
            color: fill ? (dark ? story.ink : "#fff") : ink,
            fontWeight: "600",
            fontSize: 16,
            textAlign: detail ? "left" : "center",
          }}
        >
          {selected ? "✓  " : ""}
          {label}
        </Text>
        {detail && <Text style={{ color: ink, fontSize: 14 }}>{detail}</Text>}
      </Pressable>
    );
  }
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1, backgroundColor: paper }}
    >
      <ScrollView
        ref={scroll}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          s.scroll,
          { paddingHorizontal: width < 360 ? 14 : 22 },
        ]}
      >
        <Cover story={story} scene={scene} v={v} />
        <View
          style={s.row}
          accessible
          accessibilityLabel={
            done ? "Complete" : "Step " + (j.index + 1) + " of 4"
          }
        >
          {scene.pages.map((p, i) => (
            <View
              key={p.slug}
              style={{
                flex: 1,
                height: 4,
                borderRadius: 4,
                backgroundColor: i <= j.index ? ink : edge,
              }}
            />
          ))}
        </View>
        <Text
          accessibilityRole="header"
          style={{
            color: ink,
            fontSize: 25,
            fontWeight: "600",
            letterSpacing: -0.65,
          }}
        >
          {done ? (props.onFinish ? "Saved" : "Practice complete") : step.name}
        </Text>
        {done ? (
          <Text style={{ color: ink }}>
            {props.onFinish
              ? "Changes confirmed."
              : "Sample data only. No external changes made."}
          </Text>
        ) : (
          step.blocks.map(({ kind, key, label, value, items, bounds }, idx) => {
            const k = key || idx;
            if (kind === "line")
              return (
                <View style={s.row} key={k}>
                  <Text style={{ fontSize: 16, color: ink }}>{label}</Text>
                  <Text style={{ fontSize: 16, fontWeight: "600", color: ink }}>
                    {value}
                  </Text>
                </View>
              );
            if (kind === "notice")
              return (
                <Text
                  key={k}
                  style={{
                    fontSize: 16,
                    lineHeight: 23,
                    color: ink,
                    backgroundColor: soft,
                    padding: 14,
                    borderRadius: 14,
                  }}
                >
                  {label}
                </Text>
              );
            return (
              <View key={k} style={{ gap: 9 }}>
                <Text style={{ fontSize: 15, color: ink }}>{label}</Text>
                {kind === "meter" ? (
                  <View
                    accessible
                    accessibilityRole="progressbar"
                    accessibilityLabel={label}
                    accessibilityValue={{
                      min: 0,
                      max: 100,
                      now: Math.round(Number(value)),
                    }}
                    style={{ backgroundColor: soft, borderRadius: 10 }}
                  >
                    <View
                      style={{
                        width: (Number(value) + "%") as `${number}%`,
                        height: 8,
                        borderRadius: 10,
                        backgroundColor: ink,
                      }}
                    />
                  </View>
                ) : kind === "input" ? (
                  <TextInput
                    accessibilityLabel={label}
                    style={[
                      s.button,
                      { color: ink, borderColor: edge, fontSize: 16 },
                    ]}
                    editable={!j.busy}
                    maxLength={64}
                    value={v[key]}
                    onChangeText={(value) => set(key, value)}
                  />
                ) : bounds ? (
                  <View style={s.row}>
                    {button(
                      "minus",
                      "−",
                      () => set(key, String(+v[key] - bounds[2])),
                      +v[key] <= bounds[0],
                      undefined,
                      undefined,
                      false,
                      false,
                      "Decrease " + label,
                    )}
                    <Text
                      style={{ fontSize: 21, color: ink, fontWeight: "600" }}
                    >
                      {readable(key, v[key])}
                    </Text>
                    {button(
                      "plus",
                      "+",
                      () => set(key, String(+v[key] + bounds[2])),
                      +v[key] >= bounds[1],
                      undefined,
                      undefined,
                      false,
                      false,
                      "Increase " + label,
                    )}
                  </View>
                ) : (
                  <View style={kind === "tabs" ? s.row : { gap: 9 }}>
                    {items?.map(([id, l, d, disabled]) =>
                      button(
                        id,
                        l,
                        () => set(key, id),
                        disabled,
                        v[key] === id,
                        d,
                        false,
                        kind === "tabs",
                      ),
                    )}
                  </View>
                )}
              </View>
            );
          })
        )}
        {j.problem && (
          <Text
            accessibilityRole="alert"
            style={{
              color: ink,
              fontSize: 16,
              borderLeftWidth: 3,
              borderColor: "#ce613e",
              paddingLeft: 12,
            }}
          >
            {j.problem}
          </Text>
        )}
        <View style={s.row}>
          {j.index > 0 && !done && button("back", "Back", j.back)}
          {button(
            "next",
            j.label,
            j.move,
            !!j.blocking,
            undefined,
            undefined,
            true,
            true,
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
const s = StyleSheet.create({
  scroll: {
    width: "100%",
    maxWidth: 580,
    alignSelf: "center",
    paddingTop: 16,
    paddingBottom: 42,
    gap: 18,
  },
  button: {
    minHeight: 50,
    minWidth: 50,
    borderRadius: 15,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderWidth: 1,
    justifyContent: "center",
    gap: 4,
    maxWidth: "100%",
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    alignItems: "center",
    justifyContent: "space-between",
  },
  hero: { gap: 8, padding: 22, borderRadius: 24, overflow: "hidden" },
});
export function Cover({
  story,
  scene,
  v,
}: {
  story: Props["story"];
  scene: ReturnType<Props["story"]["view"]>;
  v: Props["story"]["init"];
}) {
  const { ink, accent, id } = story;
  const info: Record<string, string[]> = {
    parcels: [
      "DESK   /   IN TRANSIT",
      "LAMP    /    " + v.day + "   " + v.slot,
    ],
    supply: [(v.shade ?? "").toUpperCase(), "Fit    " + v.size],
    quote: ["ORDER SIZE", v.qty + " × journals"],
    tender: ["GIFT    $" + v.gift, "CARD    " + scene.hero],
    collect: ["COLLECTION PASS", v.person],
    imports: ["CSV", "Person    /    Address"],
    studio: ["ESTIMATE", v.pages + " pages"],
    routing: ["REQUEST", v.doc],
    connector: ["WAREHOUSE", v.scope],
    rota: [v.day, v.slot],
    fares: ["PARIS", "LILLE"],
    standby: ["STUDIO 04", v.expiry],
    offline: ["ON DEVICE", v.quality],
    night: ["WIND DOWN", v.wind + " min"],
    house: ["SHOPPING", v.owner],
  };
  const [a, b] = info[id],
    ticket = ["fares", "collect", "standby"].includes(id),
    grid = ["imports", "rota", "supply", "connector"].includes(id),
    bars = ["offline", "quote", "studio", "routing", "house"].includes(id);
  return (
    <View style={[s.hero, { backgroundColor: ink }]}>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={{
          position: "absolute",
          right: 16,
          top: 18,
          width: 77,
          height: 66,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {id === "night" ? (
          <>
            <View
              style={{
                height: 60,
                width: 60,
                borderRadius: 35,
                backgroundColor: accent,
              }}
            />
            <View
              style={{
                position: "absolute",
                width: 54,
                height: 54,
                borderRadius: 28,
                top: -5,
                right: 0,
                backgroundColor: ink,
              }}
            />
          </>
        ) : grid ? (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 4 }}>
            {Array.from({ length: 16 }, (_, i) => (
              <View
                key={i}
                style={{
                  borderRadius: 3,
                  width: 15,
                  height: 12,
                  backgroundColor: accent,
                  opacity: [0.24, 0.52, 0.85, 1, 0.45][(i * 3) % 5],
                }}
              />
            ))}
          </View>
        ) : bars ? (
          <View
            style={{
              flexDirection: "row",
              gap: 3,
              alignItems: id === "offline" ? "center" : "flex-end",
            }}
          >
            {[12, 24, 20, 34, 23, 40, 56, 39, 49, 28, 60].map((n, i) => (
              <View
                key={i}
                style={{
                  width: 4,
                  height: n,
                  borderRadius: 3,
                  backgroundColor: accent,
                  opacity: 0.42 + i * 0.055,
                }}
              />
            ))}
          </View>
        ) : ticket ? (
          <View
            style={{
              flexDirection: "row",
              gap: 2,
              transform: [{ rotate: "-7deg" }],
              backgroundColor: accent,
              padding: 8,
              borderRadius: 6,
            }}
          >
            {[2, 1, 4, 1, 3, 2, 4, 1, 1, 5, 3, 1, 3, 2].map((n, i) => (
              <View
                key={i}
                style={{ width: n, height: 34, backgroundColor: ink }}
              />
            ))}
          </View>
        ) : (
          <>
            {[0, 1].map((i) => (
              <View
                key={i}
                style={{
                  position: "absolute",
                  width: 60,
                  height: id === "parcels" ? 32 : 40,
                  backgroundColor: accent,
                  borderRadius: 7,
                  opacity: i ? 1 : 0.4,
                  transform: [
                    { translateX: i ? 6 : -7 },
                    { translateY: i ? 8 : -9 },
                    { rotate: i ? "9deg" : "-11deg" },
                  ],
                }}
              >
                <View
                  style={{
                    backgroundColor: ink,
                    width: id === "parcels" ? 10 : 26,
                    height: id === "parcels" ? 32 : 6,
                    marginLeft: id === "parcels" ? 25 : 9,
                    marginTop: id === "parcels" ? 0 : 24,
                    opacity: 0.65,
                  }}
                />
              </View>
            ))}
          </>
        )}
      </View>
      <View style={{ paddingRight: 76, gap: 5 }}>
        <Text style={{ color: accent, fontWeight: "600", fontSize: 14 }}>
          {story.name}
        </Text>
        <Text
          style={{
            fontSize: 32,
            letterSpacing: -1,
            color: "white",
            fontWeight: "600",
          }}
        >
          {scene.hero}
        </Text>
      </View>
      <Text style={{ color: "white", fontSize: 14 }}>{scene.caption}</Text>
      {id === "tender" && (
        <View
          style={{ borderRadius: 4, height: 7, backgroundColor: "#ffffff4d" }}
        >
          <View
            style={{
              height: 7,
              borderRadius: 4,
              backgroundColor: accent,
              width: ((Number(v.gift) / 84) * 100 + "%") as `${number}%`,
            }}
          />
        </View>
      )}
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 6,
          justifyContent: "space-between",
          paddingTop: 11,
          borderTopWidth: 1,
          borderColor: "#ffffff38",
          marginTop: 6,
        }}
      >
        <Text style={{ fontSize: 12, color: "white", fontWeight: "600" }}>
          {a}
        </Text>
        <Text style={{ fontSize: 12, color: accent, fontWeight: "700" }}>
          {b}
        </Text>
      </View>
    </View>
  );
}

export default function Screen({start = 3,onFinish}: Omit<Props,'story'> = {}) {return <Journey story={imports} start={start} onFinish={onFinish}/>;}