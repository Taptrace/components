"use client";
import React, { useEffect, useRef, useState } from "react";
import { View, Text, Pressable, ScrollView, Animated, AccessibilityInfo, Platform, useWindowDimensions, useColorScheme, PanResponder, Easing, } from "react-native";
import { StatusBar } from "react-native";
import Svg, { G, Path, Rect, Circle, Ellipse, Line, Text as Label, Defs, LinearGradient, Stop, ClipPath, } from "react-native-svg";
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
function type(text: string, x: number, y: number, size = 13, col = "#fff", anchor: "start" | "middle" | "end" = "start", bold = true) {
    return (<Label x={x} y={y} fontSize={size} fontWeight={bold ? "700" : "400"} fill={col} textAnchor={anchor}>
      {text}
    </Label>);
}
export const films = ["Original", "Amber", "Blue hour"];
export function Scene({ id, v, opt, phase, playing, motion = false, }: {
    id: number;
    v: number;
    opt: number;
    phase: number;
    playing: boolean;
    motion?: boolean;
}) {
    const [progress, stage] = React.useState(motion ? 0 : 1);
    React.useEffect(() => {
        if (!motion) {
            stage(1);
            return;
        }
        const begin = Date.now();
        let frame = 0;
        function tick() {
            const fraction = Math.min(1, (Date.now() - begin) / 680);
            stage(1 - (1 - fraction) ** 3);
            if (fraction < 1)
                frame = requestAnimationFrame(tick);
        }
        tick();
        return () => cancelAnimationFrame(frame);
    }, [motion, id, phase, 0]);
    const [angle, spin] = React.useState(0);
    React.useEffect(() => {
        if (!playing || !motion)
            return;
        const stamp = Date.now(), initial = angle;
        const timer = setInterval(() => spin(initial + (Date.now() - stamp) * 0.035), 50);
        return () => clearInterval(timer);
    }, [playing, motion]);
    let t = v / 100;
    function view() {
        {
            function landscape(edit: boolean) {
                let warm = opt === 1;
                return (<G>
            <Rect width={340} height={248} fill={edit ? (warm ? "#ffc681" : "#85ace3") : "#c5c8cb"}/>
            <Circle cx={235} cy={70} r={41} fill={edit ? "#fff0cc" : "#eeeeea"}/>
            {["#bf6650", "#923b38", "#632531", "#371e2c"].map((color, i) => (<Path key={i} d={`M0 ${87 + i * 34}Q90 ${-12 + i * 59} 163 ${98 + i * 31} T340 ${51 + i * 43}V249H0Z`} fill={edit
                            ? warm
                                ? color
                                : ["#697eb2", "#435785", "#333f64", "#18213d"][i]
                            : ["#a4a9ab", "#798487", "#56616a", "#2c3638"][i]}/>))}
            {seq(9).map((i) => (<Path key={i} d={`M${i * 37} 246l10 -${30 + (i % 4) * 13} 13 ${30 + (i % 4) * 13}Z`} fill={edit ? (warm ? "#241725" : "#10162b") : "#222"}/>))}
          </G>);
            }
            return (<G>
          <Defs>
            <ClipPath id="wipe">
              <Rect x={v * 3.4} width={340} height={248}/>
            </ClipPath>
          </Defs>
          {landscape(false)}
          <G clipPath="url(#wipe)">{landscape(true)}</G>
          <Line x1={v * 3.4} x2={v * 3.4} y2={248} stroke="white" strokeWidth={2}/>
          <Circle cx={v * 3.4} cy={124} r={16} fill="white"/>
          {type("‹  ›", v * 3.4, 130, 19, "#17212f", "middle")}
        </G>);
        }
    }
    return (<Svg width="100%" height="100%" viewBox="0 0 340 248">
      {view()}
    </Svg>);
}
export const actionNames = [
    "Freeze card",
    "Set schedule",
    "Move meeting",
    "Reserve ticket",
    "Charge card",
    "Save delivery",
    "Save position",
    "Apply grade",
    "Schedule charge",
    "Reserve seat",
];
export const resetNames = [
    "Unfreeze card",
    "Change routine",
    "Reschedule",
    "New trip",
    "New order",
    "Change location",
    "Return to audio",
    "Adjust again",
    "Change window",
    "Choose again",
];
export function Decision({ id, v, opt, done, ink, muted, edge, accent, }: {
    id: number;
    v: number;
    opt: number;
    done: boolean;
    ink: string;
    muted: string;
    edge: string;
    accent: string;
}) {
    const text = (str: string, size = 14, color = ink, bold = false) => (<Text style={{
            color,
            fontSize: size,
            lineHeight: Math.round(size * 1.28),
            fontWeight: bold ? "700" : "400",
            letterSpacing: size >= 21 ? -0.65 : 0,
            flexShrink: 1,
        }}>
      {str}
    </Text>);
    const cap = (s: string) => text(s.toUpperCase(), 11, accent, true);
    const row = (l: string, r: string, large = false) => (<View style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
        }}>
      {text(l, 14, muted)}
      {text(r, large ? 20 : 15, ink, true)}
    </View>);
    const bar = (x: number) => (<View style={{
            height: 6,
            borderRadius: 5,
            backgroundColor: edge,
            overflow: "hidden",
        }}>
      <View style={{
            height: 6,
            borderRadius: 5,
            backgroundColor: accent,
            width: (x + "%") as `${number}%`,
        }}/>
    </View>);
    const tag = (s: string) => (<View style={{
            borderRadius: 16,
            borderWidth: 1,
            borderColor: edge,
            paddingHorizontal: 12,
            paddingVertical: 6,
            alignSelf: "flex-start",
        }}>
      {text(s, 13, accent, true)}
    </View>);
    const ticket = (a: string, b: string) => (<View style={{ flex: 1, gap: 3 }}>
      {cap(a)}
      {text(b, 22, ink, true)}
    </View>);
    const seam = (<View style={{ borderTopWidth: 1, borderStyle: "dashed", borderColor: edge }}/>);
    const between = {
        flexDirection: "row" as const,
        alignItems: "center" as const,
        gap: 12,
    };
    function content() {
        return (<>
          {cap(done ? "North ridge   /   New copy" : "Colour treatment")}
          {text(films[opt], 22, ink, true)}
          <View style={{ ...between, gap: 4 }}>
            {(opt === 1
                ? ["#361b24", "#903c36", "#c86746", "#ffb773", "#ffdca2"]
                : ["#15213b", "#394c7b", "#697eb2", "#85ace3", "#e3eaff"]).map((color) => (<View key={color} style={{
                    flex: 1,
                    height: 30,
                    borderRadius: 5,
                    backgroundColor: color,
                }}/>))}
          </View>
          {text(done
                ? "Original preserved in your library."
                : "The grade applies to the whole image.", 14, muted)}
        </>);
    }
    return <View style={{ gap: 10, paddingVertical: 8 }}>{content()}</View>;
}
const initial = [0, 8, 2, 0, 30, 1, 34, 45, 8, 3];
const clamp = (n: number, m: number) => Math.min(m, Math.max(0, Math.round(n)));
const web = Platform.OS === "web";
const serif = web
    ? "Georgia, serif"
    : Platform.OS === "ios"
        ? "Georgia"
        : "serif";
function useReduced() {
    const [r, set] = useState(web
        ? window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        : false);
    useEffect(() => {
        if (web) {
            let m = window.matchMedia("(prefers-reduced-motion: reduce)");
            const change = () => set(m.matches);
            m.addEventListener("change", change);
            return () => m.removeEventListener("change", change);
        }
        AccessibilityInfo.isReduceMotionEnabled().then(set);
        let sub = AccessibilityInfo.addEventListener("reduceMotionChanged", set);
        return () => sub.remove();
    }, []);
    return r;
}
export function Feature({ id, onExit }: {
    id: number;
    onExit: () => void;
}) {
    const { width } = useWindowDimensions(), wide = width >= 850, night = useColorScheme() === "dark", reduced = useReduced();
    const [v, set] = useState(45), [opt, choose] = useState(1), [phase, go] = useState(0), [failed, fail] = useState(false), [playing, play] = useState(false), [dragging, drag] = useState(false);
    const [category, title, request, saved, accent, bg] = [
        "Image grading",
        "North ridge",
        "Compare two grades",
        "Look applied",
        "#683e24",
        "#f3e9dc",
    ];
    const dim = night || [1, 6, 8, 9].includes(id), paper = dim ? "#141b23" : "#fff", ink = dim ? "#fbfaf7" : "#151e23", muted = dim ? "#bac5d0" : "#586167", border = dim ? "#384454" : "#e0e4e7", fill = dim
        ?
            "#ffc897"
        : accent;
    const rail = useRef(new Animated.Value(0)).current, enter = useRef(new Animated.Value(0)).current, feedback = useRef(new Animated.Value(0)).current;
    const [w, size] = useState(340), scroll = useRef<ScrollView>(null);
    const max = 100;
    const label = films[opt] + (phase ? "" : "  ·  " + (100 - v) + "% visible");
    const conflict = "";
    const note = "Original preserved   ·   Preview only";
    useEffect(() => {
        if (!playing)
            return;
        const timer = setInterval(() => set((n) => (n >= 100 ? 0 : n + 1)), 3600);
        return () => clearInterval(timer);
    }, [playing]);
    useEffect(() => {
        enter.setValue(reduced ? 1 : 0);
        Animated.timing(enter, {
            toValue: 1,
            duration: reduced ? 0 : 350,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: !web,
        }).start();
        scroll.current?.scrollTo({ y: 0, animated: false });
        if (!web)
            AccessibilityInfo.announceForAccessibility(phase === 2 ? saved : phase === 1 ? "Review " + label : title);
    }, [phase, reduced]);
    function pop() {
        if (reduced)
            return;
        feedback.setValue(1);
        Animated.spring(feedback, {
            toValue: 0,
            tension: 120,
            friction: 7,
            useNativeDriver: !web,
        }).start();
    }
    const start = useRef(0);
    function update(n: number) {
        set(clamp(n, max));
        fail(false);
    }
    function point(x: number, y: number) {
        ;
        ;
        update(x / 3.4);
        ;
        ;
    }
    const valueNow = useRef(v);
    valueNow.current = v;
    const pointer = useRef({ x: 0, y: 0 });
    const responder = React.useMemo(() => PanResponder.create({
        onStartShouldSetPanResponder: () => phase === 0,
        onMoveShouldSetPanResponder: () => phase === 0,
        onPanResponderGrant: (e) => {
            start.current = valueNow.current;
            pointer.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY };
            drag(true);
            point((e.nativeEvent.locationX * 340) / w, (e.nativeEvent.locationY * 340) / w);
        },
        onPanResponderMove: (e, g) => {
            let dx = ((e.nativeEvent.pageX - pointer.current.x) * 340) / w, dy = ((e.nativeEvent.pageY - pointer.current.y) * 340) / w;
            ;
            point((e.nativeEvent.locationX * 340) / w, (e.nativeEvent.locationY * 340) / w);
        },
        onPanResponderRelease: (event) => {
            const dist = event.nativeEvent.pageX - pointer.current.x;
            ;
            ;
            settle();
        },
        onPanResponderTerminate: () => {
            update(start.current);
            settle();
        },
    }), [phase, w, id, reduced]);
    function settle() {
        drag(false);
        Animated.spring(rail, {
            toValue: 0,
            friction: 7,
            useNativeDriver: !web,
        }).start();
        pop();
    }
    const options: Record<number, string[]> = {
        1: ["Tonight", "Weekdays"],
        2: ["Studio 02", "Video call"],
        3: ["Standard", "First +$22"],
        4: ["Personal", "Backup"],
        7: ["Amber", "Blue hour"],
    };
    function btn(txt: string, fn: () => void, active = false, disabled = false, desc?: string, small = false) {
        return (<Pressable key={txt} accessibilityRole="button" accessibilityLabel={desc || txt} accessibilityState={{
                disabled,
                selected: [
                    ...actionNames,
                    ...resetNames,
                    "Review",
                    "Review freeze",
                    "Charge $" + (84 - v) + " to card",
                    "Confirm",
                    "Unfreeze card",
                    "Start again",
                ].includes(txt)
                    ? undefined
                    : active,
            }} onPress={() => {
                pop();
                fn();
            }} disabled={disabled} style={({ pressed }) => ({
                borderWidth: 1,
                borderColor: active ? fill : border,
                backgroundColor: active ? fill : paper,
                opacity: disabled ? 0.42 : pressed ? 0.72 : 1,
                minHeight: small ? 46 : wide ? 54 : 48,
                minWidth: 46,
                borderRadius: small ? 16 : 18,
                justifyContent: "center",
                alignItems: "center",
                paddingHorizontal: small ? 9 : 14,
                flexGrow: small ? 0 : 1,
                transform: [{ scale: pressed && !reduced ? 0.97 : 1 }],
            })}>
        <Text style={{
                textAlign: "center",
                fontSize: small ? 18 : 16,
                color: active ? (dim ? "#14202b" : "white") : ink,
                fontWeight: "600",
            }}>
          {txt}
        </Text>
      </Pressable>);
    }
    function next() {
        play(false);
        if (phase === 0) {
            ;
            go(1);
        }
        else if (phase === 1) {
            go(2);
        }
        else {
            go(0);
            ;
            ;
            fail(false);
        }
    }
    const unit = 5;
    const sweep = useRef(new Animated.Value(1)).current;
    useEffect(() => {
        if (reduced || dragging) {
            sweep.setValue(1);
            return;
        }
        sweep.setValue(0);
        const a = Animated.timing(sweep, {
            toValue: 1,
            duration: 620,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: !web,
        });
        a.start();
        return () => a.stop();
    }, [phase, reduced, dragging, opt, 0]);
    const art = (<View style={{
            flex: wide ? 1.06 : undefined,
            justifyContent: "center",
            gap: wide ? 18 : 10,
        }}>
      <Text style={{
            fontSize: 12,
            letterSpacing: 1.8,
            fontWeight: "700",
            color: fill,
        }}>
        {category.toUpperCase()}
      </Text>
      <Text accessibilityRole="header" style={{
            fontSize: wide ? 46 : 34,
            color: ink,
            letterSpacing: -1.15,
            lineHeight: wide ? 54 : 40,
            fontFamily: serif,
            fontWeight: "400",
        }}>
        {title}
      </Text>
      <View testID="art" onLayout={(e) => size(e.nativeEvent.layout.width)} style={{
            width: "100%",
            aspectRatio: 340 / 248,
            overflow: "hidden",
            borderRadius: 23,
            backgroundColor: night
                ? "#26323e"
                : bg,
            ...(web ? ({ touchAction: "none", userSelect: "none" } as any) : {}),
        }} {...responder.panHandlers}>
        <Animated.View pointerEvents="none" style={{
            flex: 1,
            transform: [
                {
                    translateY: sweep.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, 0],
                    }),
                },
                {
                    translateX: rail.interpolate({
                        inputRange: [-1, 1],
                        outputRange: [-19, 19],
                    }),
                },
                {
                    rotate: rail.interpolate({
                        inputRange: [-1, 1],
                        outputRange: ["-3deg", "3deg"],
                    }),
                },
                {
                    scale: feedback.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 0.965],
                    }),
                },
            ],
        }}>
          <Scene id={id} v={v} opt={opt} playing={playing} phase={phase} motion={!reduced}/>
          {false}
        </Animated.View>
      </View>
    </View>);
    const presets = null as string[] | null;
    const controls = (<Animated.View style={{
            flex: wide ? 1 : undefined,
            gap: wide ? 15 : 10,
            justifyContent: "center",
            opacity: enter,
            transform: [
                {
                    translateY: enter.interpolate({
                        inputRange: [0, 1],
                        outputRange: [15, 0],
                    }),
                },
            ],
        }}>
      <Text accessibilityLiveRegion="polite" style={{
            fontSize: phase ? 25 : 15,
            lineHeight: phase ? 32 : 21,
            color: phase ? ink : muted,
            fontWeight: phase ? "700" : "400",
        }}>
        {phase === 2 ? saved : phase === 1 ? request + "?" :
            "Drag the divider to compare with the original."}
      </Text>
      {phase > 0 ? (<Decision id={id} v={v} opt={opt} done={phase === 2} ink={ink} muted={muted} edge={border} accent={fill}/>) : (<>
          <View style={{
                borderTopWidth: 1,
                borderBottomWidth: 1,
                borderColor: border,
                paddingVertical: wide ? 16 : 10,
                gap: 9,
            }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              {!phase &&
                !presets &&
                btn("−", () => update(v - unit), false, v === 0, "Decrease " + category, true)}
              <Text style={{
                flex: 1,
                textAlign: "center",
                fontWeight: "600",
                fontVariant: ["tabular-nums"],
                fontSize: 20,
                color: ink,
            }}>
                {label}
              </Text>
              {!phase &&
                !presets &&
                btn("+", () => update(v + unit), false, v === max, "Increase " + category, true)}
            </View>
            <Text style={{
                color: muted,
                textAlign: "center",
                fontSize: 14,
                lineHeight: 20,
            }}>
              {note}
            </Text>
          </View>
        </>)}
      {!phase && presets && (<View style={{ flexDirection: "row", gap: 6, flexWrap: "wrap" }}>
          {presets.map((t, i) => btn(t, () => update(i), v === (i)))}
        </View>)}
      {false}
      {false}
      {false}
      {!phase && options[id] && (<View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {options[id].map((x, i) => {
                const index = i + 1;
                return btn(x, () => {
                    choose(index);
                    fail(false);
                }, opt === index);
            })}
        </View>)}
      {false}
      {false}
      {conflict || failed ? (<Text accessibilityRole="alert" style={{
                color: dim ? "#ffb5b5" : "#a1271a",
                fontSize: 15,
                lineHeight: 21,
            }}>
          {conflict ||
                "Personal declined. Your $50 gift balance is intact. Choose Backup and try again."}
        </Text>) : null}
      {phase === 2 && (<Text style={{ color: muted, fontSize: 14, textAlign: "center" }}>
          Sample only. No external changes.
        </Text>)}
      <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
        {phase === 1 && btn("Edit", () => go(0))}
        {btn(phase === 2
            ?
                "Adjust again"
            : phase === 1
                ?
                    "Apply grade"
                :
                    "Review", next, true, !!conflict || failed)}
      </View>
    </Animated.View>);
    return (<ScrollView ref={scroll} scrollEnabled={!dragging} contentContainerStyle={{
            paddingHorizontal: wide ? 36 : 18,
            paddingTop: wide ? 14 : 2,
            paddingBottom: 34,
            alignItems: "center",
            flexGrow: 1,
            justifyContent: wide ? "center" : "flex-start",
        }}>
      <View style={{
            width: "100%",
            maxWidth: wide ? 1060 : 490,
            alignSelf: "center",
            padding: wide ? 36 : 0,
            backgroundColor: paper,
            borderRadius: 32,
            gap: wide ? 30 : 8,
        }}>
        <View style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
        }}>
          <Pressable accessibilityRole="button" onPress={onExit} style={{ minHeight: 44, justifyContent: "center" }}>
            <Text style={{ color: ink, fontSize: 16, fontWeight: "600" }}>
              Reset
            </Text>
          </Pressable>
          <Text style={{ color: muted, fontSize: 13 }}>
            {" "}
            {phase === 2 ? "Complete" : phase ? "Review" : "Explore"} /{" "}
            {phase + 1} of 3
          </Text>
        </View>
        <View style={{
            flexDirection: wide ? "row" : "column",
            gap: wide ? 48 : 12,
        }}>
          
          {art}
          {controls}
        </View>
      </View>
    </ScrollView>);
}
export default function Screen() { const [key, reset] = useState(0); return <Feature key={key} id={7} onExit={() => reset(n => n + 1)}/>; }
