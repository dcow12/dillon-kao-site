import type { CSSProperties } from "react";
import { site } from "@/content/site";

type Item = Omit<(typeof site.experience)[number], "logo" | "mark" | "points"> & {
  logo: string;
  mark: string;
  points: readonly string[];
};

export function ExperienceList({ items }: { items: readonly Item[] }) {
  return (
    <ul className="exp-list">
      {items.map((item, i) => (
        <li key={item.role + item.org} className="exp-item" data-reveal style={{ "--i": i } as CSSProperties}>
          <div className={`exp-logo ${item.logo ? "" : "exp-logo-text"} ${item.fill ? "exp-logo-fill" : ""}`} aria-hidden="true">
            {item.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.logo} alt="" loading="lazy" decoding="async" />
            ) : (
              item.mark
            )}
          </div>
          <div className="exp-body">
            <div className="exp-head">
              <h3 className="exp-role">
                {item.role} <span className="exp-org">· {item.org}</span>
              </h3>
              <span className="exp-dates">{item.dates}</span>
            </div>
            {item.points.length ? (
            <ul className="exp-points">
              {item.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
