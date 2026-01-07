// src/pages/favorites/mobile/FavoritesMobile.jsx
import React, { useMemo, useState } from "react";

import locationIcon from "../../../icon/location.png";

import shareIcon from "../../../icon/share.png";

export default function FavoritesMobile() {
  const initial = useMemo(
    () => [
      { id: "m1", name: "카페이름", hours: "00:00 - 00:00", reviews: "0,000개", memo: "" },
      { id: "m2", name: "카페이름", hours: "00:00 - 00:00", reviews: "0,000개", memo: "" },
      { id: "m3", name: "카페이름", hours: "00:00 - 00:00", reviews: "0,000개", memo: "" },
      { id: "m4", name: "카페이름", hours: "00:00 - 00:00", reviews: "0,000개", memo: "" },
      { id: "m5", name: "카페이름", hours: "00:00 - 00:00", reviews: "0,000개", memo: "" },
    ],
    []
  );

  const [items, setItems] = useState(initial);

  const onMemoChange = (id, v) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, memo: v } : it)));
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerRow}>
          <span style={styles.headerStar} aria-hidden="true">
            ★
          </span>
          <div>
            <div style={styles.title}>MY CAFE</div>
            <div style={styles.subTitle}>내가 즐겨찾기한 카페</div>
          </div>
        </div>
      </header>

      {/* Sort */}
      <div style={styles.sortBar}>
        <button type="button" style={styles.sortBtn}>
          <span style={styles.sortArrow}>⌄</span>
          <span>이름순</span>
        </button>
      </div>

      {/* List */}
      <div style={styles.list}>
        {items.map((cafe) => (
          <MobileRow key={cafe.id} cafe={cafe} onMemoChange={onMemoChange} />
        ))}
      </div>
    </div>
  );
}

function MobileRow({ cafe, onMemoChange }) {
  return (
    <div style={styles.row}>
      {/* top line */}
      <div style={styles.rowTop}>
        <div style={styles.left}>
          <span style={styles.rowStar} aria-hidden="true">
            ★
          </span>
          <div style={styles.info}>
            <div style={styles.name}>{cafe.name}</div>
            <div style={styles.meta}>영업시간 {cafe.hours}</div>
            <div style={styles.meta}>리뷰 {cafe.reviews}</div>
          </div>
        </div>

        <div style={styles.right}>
          <div style={styles.iconRow}>
            <button type="button" style={styles.iconBtn} title="위치">
              <img src={locationIcon} alt="location" style={styles.iconImg} />
            </button>
            <button type="button" style={styles.iconBtn} title="공유">
              <img src={shareIcon} alt="share" style={styles.iconImg} />
            </button>
          </div>

          <button type="button" style={styles.memoBtn}>
            메모+
          </button>
        </div>
      </div>

      {/* memo bubble input */}
      <div style={styles.bubbleWrap}>
        <div style={styles.bubble}>
          <input
            value={cafe.memo}
            onChange={(e) => onMemoChange(cafe.id, e.target.value)}
            placeholder="나의 한마디"
            style={styles.bubbleInput}
          />
          <div style={styles.bubbleTail} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

/* ---------------- styles ---------------- */

const PINK = "#84DEEE";
const LINE = "#E9E9E9";
const TEXT = "#4A4A4A";
const SUB = "#7A7A7A";

const styles = {
  page: {
    width: "100%",
    height: "100%",
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },

  header: {
    padding: "18px 16px 10px 16px",
  },
  headerRow: { display: "flex", alignItems: "center", gap: 10 },
  headerStar: { fontSize: 26, color: PINK, lineHeight: 1 },
  title: { fontSize: 20, fontWeight: 900, color: TEXT },
  subTitle: { marginTop: 3, fontSize: 13, fontWeight: 600, color: SUB },

  sortBar: {
    padding: "6px 16px 10px 16px",
    borderBottom: `1px solid ${LINE}`,
  },
  sortBtn: {
    border: "none",
    background: "transparent",
    padding: 0,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 800,
    color: TEXT,
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
  },
  sortArrow: { color: SUB, fontSize: 18, transform: "translateY(-1px)" },

  list: {
    flex: 1,
    overflowY: "auto",
  },

  row: {
    padding: "14px 16px 14px 16px",
    borderBottom: `1px solid ${LINE}`,
  },

  rowTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },

  left: { display: "flex", gap: 10, minWidth: 0 },
  rowStar: { fontSize: 22, color: PINK, width: 22, textAlign: "center" },
  info: { minWidth: 0 },
  name: { fontSize: 16, fontWeight: 900, color: TEXT },
  meta: { marginTop: 4, fontSize: 12, fontWeight: 600, color: SUB },

  right: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10 },
  iconRow: { display: "flex", alignItems: "center", gap: 8 },
  iconBtn: {
    width: 30,
    height: 30,
    borderRadius: 10,
    border: "none",
    background: "transparent",
    padding: 0,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  iconImg: { width: 18, height: 18, objectFit: "contain" },

  memoBtn: {
    height: 34,
    padding: "0 14px",
    borderRadius: 10,
    border: "none",
    background: PINK,
    color: "#fff",
    fontSize: 13,
    fontWeight: 900,
    cursor: "pointer",
  },

  bubbleWrap: {
    marginTop: 12,
  },

  bubble: {
    position: "relative",
    borderRadius: 10,
    border: `1px solid ${PINK}`,
    background: "#fff",
    height: 48,
    display: "flex",
    alignItems: "center",
    padding: "0 12px",
  },

  bubbleInput: {
    width: "100%",
    height: "100%",
    border: "none",
    outline: "none",
    fontSize: 13,
    fontWeight: 700,
    color: TEXT,
  },

  // 꼬리(오른쪽 위에 붙는 느낌)
  bubbleTail: {
    position: "absolute",
    right: 26,
    top: -10,
    width: 0,
    height: 0,
    borderLeft: "10px solid transparent",
    borderRight: "10px solid transparent",
    borderBottom: `10px solid ${PINK}`,
    transform: "translateY(1px)",
  },
};
