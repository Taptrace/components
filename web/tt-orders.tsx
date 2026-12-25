"use client";
import { useState } from "react";
import {
  Package,
  Check,
  Truck,
  Box,
  House,
  ChevronDown,
  Coffee,
  Layers,
  PackageCheck,
} from "lucide-react";

const stages = ["Confirmed", "Packed", "In transit", "Delivered"] as const;
export type Shipment = {
  id: string;
  item: string;
  status: (typeof stages)[number];
  update: string;
  destination: string;
  details: string;
};
const samples: Shipment[] = [
  {
    id: "824",
    item: "Espresso duo",
    status: "In transit",
    update: "Friday · 12–4 pm",
    destination: "Front door",
    details: "Left the local depot at 8:45 am.",
  },
  {
    id: "823",
    item: "Ceramic dripper",
    status: "Packed",
    update: "Leaves tomorrow",
    destination: "Front door",
    details: "Label created. Waiting for the carrier.",
  },
  {
    id: "822",
    item: "Filter papers",
    status: "Delivered",
    update: "Delivered Monday",
    destination: "Front door",
    details: "Left at your door at 11:02 am.",
  },
];
export default function Orders({
  orders = samples,
  onSelect,
}: {
  orders?: Shipment[];
  onSelect?: (id: string) => void;
}) {
  const [selected, select] = useState(""),
    [expanded, expand] = useState(false);
  const order = orders.find((o) => o.id === selected) ?? orders[0];
  if (!order) return <p role="status">No orders yet.</p>;
  const step = stages.indexOf(order.status);
  return (
    <div className="ttship">
      <style>{`
        .ttship {
          container-type: inline-size;
          background: var(--card, #fff);
          overflow: hidden;
          border-radius: var(--radius, 20px);
          border: 1px solid var(--border, #e5e2dd);
          color: var(--card-foreground, #28241f);
          box-shadow: 0 8px 30px #22170409;
          font: 500 14px/1.45 var(--font-sans, system-ui);
          text-align: left;
          overflow-wrap: anywhere;
        }
        .ttship * {
          box-sizing: border-box;
        }
        .ttship .shipgrid {
          display: grid;
          grid-template-columns: 38% 1fr;
        }
        .ttship .shiplist {
          background: var(--muted, #faf9f6);
          padding: 24px 14px;
          border-right: 1px solid var(--border, #ece9e1);
        }
        .ttship .shiplist strong {
          display: block;
          font: italic 700 30px Georgia;
          margin: 0 10px 20px;
          letter-spacing: -1.8px;
        }
        .ttship small {
          display: block;
          font-size: 12px;
          color: var(--muted-foreground, #736d65);
          font-weight: 450;
          margin: 2px 0;
        }
        .ttship .shiplist button {
          justify-content: flex-start;
        }
        .ttship button {
          background: none;
          font: inherit;
          display: flex;
          align-items: center;
          gap: 12px;
          text-align: left;
          color: inherit;
          width: 100%;
          cursor: pointer;
          border-radius: var(--radius, 13px);
          border: 1px solid transparent;
          padding: 11px;
          margin: 4px 0;
        }
        .ttship button:hover {
          background: var(--muted, #efeee9);
        }
        .ttship button[aria-pressed="true"] {
          background: var(--card, white);
          box-shadow: 0 2px 6px #30240c08;
          border-color: var(--border, #e9e5dd);
        }
        .ttship .itemmark {
          display: grid;
          place-items: center;
          flex: none;
          width: 42px;
          height: 46px;
          border-radius: var(--radius, 9px);
          background: var(--muted, #efd8c6);
          color: var(--foreground, #843716);
        }
        .ttship button:nth-of-type(2) .itemmark {
          background: var(--muted, #e3e9dc);
          color: var(--muted-foreground, #3b583c);
        }
        .ttship button:nth-of-type(3) .itemmark {
          background: var(--muted, #e1e7f0);
          color: var(--foreground, #31507a);
        }
        .ttship .shipping {
          padding: clamp(18px, 4cqw, 36px);
          min-width: 0;
        }
        .ttship .route {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border, #ebe8e0);
          padding-bottom: 18px;
        }
        .ttship .route b {
          font: 500 31px/1.3 var(--font-sans, system-ui);
          letter-spacing: -1.3px;
        }
        .ttship .route > svg {
          color: var(--muted-foreground, #256148);
          background: var(--muted, #e6f3ea);
          border-radius: 50%;
          padding: 12px;
        }
        .ttship ol {
          padding: 0;
          margin: 20px 0;
          list-style: none;
        }
        .ttship li {
          position: relative;
          display: flex;
          align-items: center;
          gap: 13px;
          color: var(--muted-foreground, #77716a);
          padding: 7px 0;
        }
        .ttship li:before {
          content: "";
          width: 2px;
          background: var(--muted, #e9e6e1);
          position: absolute;
          height: 16px;
          left: 12px;
          top: -8px;
        }
        .ttship li:first-child:before {
          display: none;
        }
        .ttship li svg {
          background: var(--muted, #f4f3ef);
          border-radius: 50%;
          padding: 5px;
        }
        .ttship li[data-active="true"] {
          color: var(--foreground, #215441);
        }
        .ttship li[data-active="true"]:before,
        .ttship li[data-active="true"] svg {
          background: #225843;
          color: #fff;
        }
        .ttship li[aria-current="step"] {
          font-weight: 700;
        }
        .ttship .shipping button {
          background: var(--muted, #f6f5f2);
          padding: 13px 16px;
          justify-content: space-between;
        }
        .ttship .shipping button[aria-expanded="true"] svg {
          transform: rotate(180deg);
        }
        .ttship .details {
          padding: 10px 12px;
          line-height: 1.7;
        }
        @container (max-width:580px) {
          .ttship .shipgrid {
            display: block;
          }
          .ttship .shiplist {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            padding: 10px;
            gap: 4px;
          }
          .ttship .shiplist strong {
            grid-column: 1/-1;
            font-size: 23px;
            margin: 0 5px;
          }
          .ttship .shiplist button {
            padding: 8px 3px;
            font-size: 12px;
            flex-direction: column;
            gap: 4px;
            text-align: center;
          }
          .ttship .itemmark {
            width: 32px;
            height: 32px;
          }
        }

.ttship :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttship,.ttship *,.ttship *::before,.ttship *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="shipgrid">
        <div className="shiplist">
          <strong>Your orders</strong>
          {orders.map((o, i) => {
            const Icon = [Package, Coffee, Layers][i % 3];
            return (
              <button
                type="button"
                key={o.id}
                aria-label={"#" + o.id + " · " + o.item}
                aria-pressed={order.id === o.id}
                onClick={() => {
                  select(o.id);
                  expand(false);
                  onSelect?.(o.id);
                }}
              >
                <span className="itemmark">
                  <Icon size={20} />
                </span>
                <span>
                  {o.item}
                  <small>#{o.id}</small>
                </span>
              </button>
            );
          })}
        </div>
        <div className="shipping" key={order.id}>
          <div className="route" aria-live="polite">
            <div>
              <small>Order #{order.id}</small>
              <b>{order.status}</b>
            </div>
            {step === 3 ? <PackageCheck size={51} /> : <Truck size={51} />}
          </div>
          <ol>
            {stages.map((name, i) => {
              const Icon = i < step ? Check : [Package, Box, Truck, House][i];
              return (
                <li
                  data-active={i <= step}
                  aria-current={i === step ? "step" : undefined}
                  key={name}
                >
                  <Icon size={26} />
                  {name}
                </li>
              );
            })}
          </ol>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => expand(!expanded)}
          >
            {expanded ? "Hide details" : "Delivery details"}
            <ChevronDown size={16} />
          </button>
          {expanded && (
            <div className="details">
              <b>{order.update}</b> · {order.destination}
              <small>{order.details}</small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
