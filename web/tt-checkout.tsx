"use client";
import { useState, useRef } from "react";
import {
  Minus,
  Plus,
  Check,
  ChevronLeft,
  Package,
  ArrowUpRight,
  LockKeyhole,
  ShoppingBag,
} from "lucide-react";
type Cart = {
  quantity: number;
  grind: string;
  express: boolean;
  promo: boolean;
};
const initial: Cart = {
  quantity: 2,
  grind: "Whole bean",
  express: false,
  promo: false,
};
const money = (amount: number) => "$" + amount.toFixed(2);
function quote(cart: Cart) {
  const items = cart.quantity * 24,
    delivery = cart.express ? 8 : 0,
    saving = cart.promo ? 6 : 0;
  return { items, delivery, saving, total: items + delivery - saving };
}
function Summary({ cart }: { cart: Cart }) {
  const { items, delivery, saving, total } = quote(cart);
  return (
    <div className="onbill">
      <div>
        <span>House espresso × {cart.quantity}</span>
        <b>{money(items)}</b>
      </div>
      <div>
        <span>{cart.express ? "Express" : "Standard"} delivery</span>
        <b>{delivery ? money(delivery) : "Free"}</b>
      </div>
      {saving > 0 && (
        <div className="ondiscount">
          <span>BREW</span>
          <b>−{money(saving)}</b>
        </div>
      )}
      <div aria-live="polite">
        <span>Total</span>
        <strong>{money(total)}</strong>
      </div>
    </div>
  );
}
function Roast({ cart }: { cart: Cart }) {
  return (
    <div className="onvisual">
      <div className="onart" aria-hidden="true">
        <div className="onbag">
          <b>Onda.</b>
          <em>01</em>
          <i />
          <span>
            HOUSE ESPRESSO
            <br />
            250 G
          </span>
        </div>
      </div>
      <div className="onproduct">
        <strong>House espresso</strong>
        <span>
          {cart.quantity} × 250 g · {cart.grind}
        </span>
      </div>
    </div>
  );
}
type Screen = "basket" | "checkout" | "receipt";
export type Order = {
  quantity: number;
  grind: string;
  shipping: "express" | "standard";
  coupon: string;
};
export default function Store({
  start = "checkout",
  onStep,
  simulateDecline = false,
  placeOrder,
}: {
  start?: Screen;
  onStep?: (index: number) => void;
  simulateDecline?: boolean;
  placeOrder?: (order: Order) => Promise<void>;
}) {
  const [screen, show] = useState(start),
    [cart, set] = useState<Cart>(initial),
    [code, type] = useState(""),
    [invalid, error] = useState(false),
    [status, mark] = useState<"ready" | "pending" | "failed">("ready"),
    [details, expand] = useState(false);
  const busy = useRef(false),
    declined = useRef(false);
  const pending = status === "pending";
  function go(next: Screen) {
    if (busy.current) return;
    show(next);
    mark("ready");
    error(false);
    expand(false);
    onStep?.(["basket", "checkout", "receipt"].indexOf(next));
  }
  function change(update: Partial<Cart>) {
    set({ ...cart, ...update });
    mark("ready");
  }
  async function pay() {
    if (busy.current) return;
    busy.current = true;
    mark("pending");
    try {
      if (placeOrder)
        await placeOrder({
          quantity: cart.quantity,
          grind: cart.grind,
          shipping: cart.express ? "express" : "standard",
          coupon: cart.promo ? "BREW" : "",
        });
      else {
        await new Promise((resolve) => setTimeout(resolve, 700));
        if (simulateDecline && !declined.current) {
          declined.current = true;
          throw Error();
        }
      }
    } catch {
      mark("failed");
      busy.current = false;
      return;
    }
    busy.current = false;
    go("receipt");
  }
  return (
    <div className="onda">
      <style>{styles}</style>
      <div className="ontop">
        <b>Onda.</b>
        <span>
          {screen === "basket" ? (
            <ShoppingBag size={14} />
          ) : (
            <LockKeyhole size={13} />
          )}
          {screen === "basket"
            ? "Your bag"
            : placeOrder
              ? "Checkout"
              : "Test checkout"}
        </span>
      </div>
      <div className="onlayout">
        <Roast cart={cart} />
        <div className="onright" key={screen} aria-live="polite">
          {screen === "basket" ? (
            <>
              <h2>Choose your coffee</h2>
              <p>Milk chocolate, cherry and toasted almond.</p>
              <fieldset>
                <legend>Grind</legend>
                <div className="ongrind">
                  {["Whole bean", "Espresso", "Filter"].map((grind) => (
                    <button
                      type="button"
                      key={grind}
                      aria-pressed={cart.grind === grind}
                      onClick={() => change({ grind })}
                    >
                      {grind}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="onqty">
                <span>Quantity</span>
                <div>
                  <button
                    type="button"
                    aria-label="Remove a bag"
                    disabled={cart.quantity <= 1}
                    onClick={() => change({ quantity: cart.quantity - 1 })}
                  >
                    <Minus size={15} />
                  </button>
                  <output>{cart.quantity}</output>
                  <button
                    type="button"
                    aria-label="Add a bag"
                    disabled={cart.quantity >= 9}
                    onClick={() => change({ quantity: cart.quantity + 1 })}
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>
              <button
                type="button"
                className="onmain"
                onClick={() => go("checkout")}
              >
                Checkout · {money(quote(cart).items)} <ArrowUpRight size={16} />
              </button>
            </>
          ) : screen === "checkout" ? (
            <>
              <div className="onheading">
                <h2>Delivery</h2>
                <button
                  disabled={pending}
                  type="button"
                  onClick={() => go("basket")}
                >
                  <ChevronLeft size={13} />
                  Edit bag
                </button>
              </div>
              <fieldset disabled={pending} aria-label="Delivery speed">
                {[false, true].map((express) => (
                  <label key={String(express)}>
                    <input
                      type="radio"
                      checked={cart.express === express}
                      onChange={() => change({ express })}
                    />
                    <span>
                      {express ? "Express" : "Standard"}
                      <small>{express ? "1–2 days" : "3–5 days"}</small>
                    </span>
                    <b>{express ? "$8" : "Free"}</b>
                  </label>
                ))}
                <details>
                  <summary>
                    {cart.promo ? "BREW applied" : "Add promo code"}
                  </summary>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const valid = code.trim().toUpperCase() === "BREW";
                      change({ promo: valid });
                      error(!valid);
                    }}
                  >
                    <input
                      aria-label="Discount code"
                      placeholder="Try BREW"
                      value={code}
                      disabled={cart.promo}
                      onChange={(e) => {
                        type(e.target.value);
                        error(false);
                      }}
                    />
                    {cart.promo ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          change({ promo: false });
                          error(false);
                          type("");
                        }}
                      >
                        Remove
                      </button>
                    ) : (
                      <button type="submit">Apply</button>
                    )}
                  </form>
                  {invalid && <p role="alert">Unknown code. Try BREW.</p>}
                </details>
              </fieldset>
              <Summary cart={cart} />
              {status === "failed" && (
                <p role="alert">
                  Payment failed. Your bag is saved. Check your details and
                  retry.
                </p>
              )}
              <button
                type="button"
                className="onmain"
                onClick={pay}
                disabled={pending}
              >
                {pending
                  ? "Processing…"
                  : status === "failed"
                    ? "Retry payment"
                    : (placeOrder ? "Pay " : "Test payment · ") +
                      money(quote(cart).total)}
              </button>
            </>
          ) : (
            <>
              <div className="onsuccess" role="status">
                <Check size={20} />
                <h2>{placeOrder ? "Order received" : "Test complete"}</h2>
              </div>
              <p>
                {placeOrder ? "Thank you for your order." : "No money moved."}{" "}
                {cart.express
                  ? "Express delivery in 1–2 days."
                  : "Standard delivery in 3–5 days."}
              </p>
              <Summary cart={cart} />
              <button
                type="button"
                aria-expanded={details}
                className="oninfo"
                onClick={() => expand(!details)}
              >
                <Package size={16} />
                Packing details{" "}
                {details ? <Minus size={14} /> : <Plus size={14} />}
              </button>
              {details && (
                <p>
                  {cart.grind} · {cart.quantity * 250} g in {cart.quantity}{" "}
                  {cart.quantity === 1 ? "bag" : "bags"}.
                </p>
              )}
              <button
                type="button"
                className="onmain"
                onClick={() => {
                  set(initial);
                  type("");
                  go("basket");
                }}
              >
                Start again
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
const styles = `
.onda{container-type:inline-size;--ink:#25241d;background:var(--card, #fffefa);color:var(--card-foreground, var(--ink));font:14px/1.45 var(--font-sans, Inter,system-ui,sans-serif);letter-spacing:-.02em;box-shadow:0 18px 40px -26px #382d2040;border:1px solid var(--border, #e5e1da);padding:clamp(15px,2vw,26px);border-radius:var(--radius, 18px);text-align:left}
.onda *{box-sizing:border-box;margin:0}
.onda :is(button,input,fieldset,summary){font:inherit;letter-spacing:inherit;color:inherit;border:none;background:none;padding:0;min-width:0}
.onda button,.onda summary{cursor:pointer}
.onda button:disabled{opacity:.52;cursor:default}
.onda :focus-visible{outline:3px solid #4361cd;outline-offset:2px}
.onda :is(.ontop,.ontop span,.onproduct,.onheading,.ongrind,.onqty,.onqty div,button,label,form,.onbill>div,.onsuccess){display:flex;align-items:center;gap:7px}
.onda :is(.ontop,.onproduct,.onheading,.onqty,.onbill>div){justify-content:space-between}
.onda .ontop{padding-bottom:19px}
.onda .ontop b,.onda .onbag b{font:italic 700 32px/1 Georgia,serif;letter-spacing:-.09em}
.onda .ontop span,.onda .onproduct span,.onda small{font-size:12px;color:var(--muted-foreground, #6e695d)}
.onda .onlayout{display:grid;grid-template-columns:1fr 1fr;gap:6%;align-items:center}
.onart{container-type:inline-size;aspect-ratio:1/1.02;border-radius:var(--radius, 12px);isolation:isolate;position:relative;overflow:hidden;display:grid;place-items:center;background:linear-gradient(144deg,#faf0dc 0%,#d4b89b 66%,#aa8769 100%)}
.onart:before{content:"";position:absolute;inset:-12%;background:linear-gradient(128deg,#71564036 17%,transparent 19% 33%,#fff9e44a 36% 53%,transparent 54%);filter:blur(8px)}
.onda .onbag{position:relative;isolation:isolate;overflow:hidden;transform:rotate(-8deg);height:73%;width:50%;background:linear-gradient(95deg,#b83817,#ff7045 7%,#ed5126 36%,#f65d32 82%,#c63614 97%);box-shadow:2cqw 6cqw 4cqw #4d210e61,10cqw 10cqw 11cqw #461f1240,inset 0 -3cqw 4cqw #62150054;color:var(--foreground, #341c11);transition:transform .5s}
.onda .onbag:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,#77250c66 0 .3cqw,transparent .3cqw .7cqw) top/100% 5% no-repeat,linear-gradient(170deg,#fff4,transparent 16% 75%,#4002),linear-gradient(85deg,transparent 84%,#fff2 91%,transparent 93%)}
.onda .onbag b{position:absolute;top:11%;left:9%;font-size:12cqw}
.onda .onbag em,.onda .onbag span{font:600 2.1cqw/1.2 ui-monospace,monospace;position:absolute;bottom:7%;left:10%}
.onda .onbag em{left:auto;right:10%;font-size:5cqw}
.onda .onbag i{position:absolute;inset:39% -20% 27%;background:repeating-radial-gradient(ellipse at 50% 125%,#472217 0 4%,transparent 4.3% 7%);transform:rotate(-19deg)}
.onda .onproduct{margin-top:12px;flex-wrap:wrap}
.onda .onproduct strong{font-size:14px;font-weight:600}
.onda .onright{min-width:0}
.onda h2{font:500 24px/1.18 var(--font-sans, Inter,system-ui,sans-serif);letter-spacing:-.05em;color:inherit;text-align:left}
.onda p{font-size:13px;margin:7px 0 12px;color:var(--muted-foreground, #686355)}
.onda fieldset{margin:14px 0}
.onda legend{padding:0;margin-bottom:10px;font-weight:540}
.onda label{cursor:pointer;border:1px solid var(--border, #e5e2da);padding:8px 12px;border-radius:var(--radius, 10px);font-size:13px;margin-bottom:7px;gap:11px}
.onda label:has(:checked),.onda .ongrind button[aria-pressed=true]{background:var(--muted, #f5f2eb);border-color:#514d43}
.onda label small{display:block;font-size:11px}
.onda label b{margin-left:auto;font-weight:550}
.onda input[type=radio]{appearance:auto;accent-color:var(--ink);width:15px;height:15px}
.onda summary,.onda .onheading button{font-size:13px;text-decoration:underline;text-underline-offset:3px;padding:6px 0}
.onda form{margin-top:8px}
.onda form input,.onda form button,.onda .ongrind button,.onda .onqty div{border:1px solid var(--border, #ddd9cf);border-radius:var(--radius, 9px);padding:10px;font-size:13px}
.onda form input{flex:1}
.onda .ongrind{flex-wrap:wrap}
.onda .ongrind button:hover,.onda .onqty button:hover{background:var(--muted, #f6f2e9)}
.onda .onqty{margin:18px 0}
.onda .onqty div{padding:0}
.onda .onqty button{padding:11px}
.onda .onbill>div{font-size:13px;margin:5px 0}
.onda .onbill b{font-weight:500}
.onda .onbill>div:last-child{font-size:17px;border-top:1px solid var(--border, #e8e3da);margin:12px 0;padding-top:11px}
.onda .onbill strong{font-weight:620}
.onda .ondiscount,.onda .onsuccess svg{color:var(--muted-foreground, #26714f)}
.onda .onmain{background:var(--ink);border-radius:var(--radius, 10px);color:white;justify-content:center;width:100%;min-height:46px;margin-top:16px;font-weight:540}
.onda .onmain:hover{background:#474338}
.onda .oninfo{font-size:13px;padding:10px 0}
.onda [role=alert]{color:var(--foreground, #a52f15)}
@container(max-width:570px){
.onda .onlayout{grid-template-columns:minmax(0,1fr);gap:20px}
.onda .onvisual{display:flex;align-items:center;gap:13px}
.onda .onart{width:84px;flex-shrink:0}
.onda .onproduct{display:grid;margin:0;gap:4px}
.onda .ongrind button{padding:9px 7px;font-size:12px}
}
@media(prefers-reduced-motion:no-preference){
.onda .onvisual:hover .onbag{transform:translateY(-2%) rotate(-3deg)}
.onright{animation:onshow .28s ease-out}
@keyframes onshow{from{opacity:.2;transform:translateY(5px)}}
}

.onda :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.onda,.onda *,.onda *::before,.onda *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`;
