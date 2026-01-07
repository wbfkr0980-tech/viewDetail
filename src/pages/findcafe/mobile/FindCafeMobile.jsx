// src/pages/findcafe/mobile/FindCafeMobile.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";

export default function FindCafeMobile() {
  const distanceOptions = useMemo(
    () => [
      { label: "300m", km: 0.3 },
      { label: "500m", km: 0.5 },
      { label: "1km", km: 1.0 },
      { label: "2km", km: 2.0 },
    ],
    []
  );

  const [distanceKm, setDistanceKm] = useState(1.0);
  const [places, setPlaces] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef(null);
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const circleRef = useRef(null);

  const centerRef = useRef({ lat: 37.5563, lng: 126.9220 });

  const selectedLabel =
    distanceOptions.find((o) => o.km === distanceKm)?.label ?? `${distanceKm}km`;

  /* ---------- dropdown 외부 클릭 ---------- */
  useEffect(() => {
    const onClick = (e) => {
      if (!dropdownRef.current?.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  /* ---------- 지도 초기화 ---------- */
  useEffect(() => {
    let cancelled = false;

    const init = async () => {
      for (let i = 0; i < 50; i++) {
        if (window.kakao?.maps?.services && mapContainerRef.current) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      if (cancelled) return;

      const kakao = window.kakao;
      const map = new kakao.maps.Map(mapContainerRef.current, {
        center: new kakao.maps.LatLng(centerRef.current.lat, centerRef.current.lng),
        level: 4,
      });
      mapRef.current = map;

      drawCircle(distanceKm);
      search(distanceKm);

      kakao.maps.event.addListener(map, "idle", () => {
        const c = map.getCenter();
        centerRef.current = { lat: c.getLat(), lng: c.getLng() };
        drawCircle(distanceKm);
        search(distanceKm);
      });
    };

    init();
    return () => (cancelled = true);
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;
    drawCircle(distanceKm);
    search(distanceKm);
  }, [distanceKm]);

  /* ---------- Kakao helpers ---------- */

  function clearMarkers() {
    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = [];
  }

  function drawCircle(km) {
    const kakao = window.kakao;
    if (!mapRef.current) return;

    if (circleRef.current) circleRef.current.setMap(null);

    circleRef.current = new kakao.maps.Circle({
      center: new kakao.maps.LatLng(centerRef.current.lat, centerRef.current.lng),
      radius: km * 1000,
      strokeWeight: 2,
      strokeColor: PINK,
      strokeOpacity: 0.9,
      fillColor: PINK,
      fillOpacity: 0.12,
    });
    circleRef.current.setMap(mapRef.current);
  }

  function search(km) {
    const kakao = window.kakao;
    const ps = new kakao.maps.services.Places();
    const center = new kakao.maps.LatLng(centerRef.current.lat, centerRef.current.lng);

    ps.categorySearch(
      "CE7",
      (data, status) => {
        if (status !== kakao.maps.services.Status.OK) {
          setPlaces([]);
          clearMarkers();
          return;
        }

        clearMarkers();

        const list = data
          .map((p) => ({
            id: p.id,
            name: p.place_name,
            lat: Number(p.y),
            lng: Number(p.x),
            dist: haversine(
              centerRef.current.lat,
              centerRef.current.lng,
              Number(p.y),
              Number(p.x)
            ),
          }))
          .sort((a, b) => a.dist - b.dist);

        list.forEach((p) => {
          const m = new kakao.maps.Marker({
            position: new kakao.maps.LatLng(p.lat, p.lng),
          });
          m.setMap(mapRef.current);
          markersRef.current.push(m);
        });

        setPlaces(list);
      },
      { location: center, radius: km * 1000 }
    );
  }

  return (
    <div style={styles.page}>
      {/* 상단 위치 */}
      <div style={styles.header}>📍 서울시 마포구 서교동</div>

      {/* 지도 */}
      <div style={styles.mapArea}>
        <div ref={mapContainerRef} style={styles.map} />

        {/* 거리 드롭다운 */}
        <div style={styles.overlay} ref={dropdownRef}>
          <button style={styles.dropBtn} onClick={() => setIsOpen((v) => !v)}>
            거리(km)
          </button>
          {isOpen && (
            <div style={styles.menu}>
              {distanceOptions.map((o) => (
                <button
                  key={o.km}
                  style={{
                    ...styles.menuItem,
                    ...(o.km === distanceKm ? styles.active : null),
                  }}
                  onClick={() => {
                    setDistanceKm(o.km);
                    setIsOpen(false);
                  }}
                >
                  {o.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 리스트 */}
      <div style={styles.list}>
        {places.map((p) => (
          <div key={p.id} style={styles.card}>
            <div>
              <div style={styles.name}>{p.name}</div>
              <div style={styles.meta}>거리 {format(p.dist)}</div>
            </div>
            <button style={styles.routeBtn}>길찾기</button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- utils ---------- */

function haversine(a, b, c, d) {
  const R = 6371000;
  const toRad = (x) => (x * Math.PI) / 180;
  const dLat = toRad(c - a);
  const dLng = toRad(d - b);
  return Math.round(
    R *
      2 *
      Math.atan2(
        Math.sqrt(
          Math.sin(dLat / 2) ** 2 +
            Math.cos(toRad(a)) * Math.cos(toRad(c)) * Math.sin(dLng / 2) ** 2
        ),
        Math.sqrt(1 -
          (Math.sin(dLat / 2) ** 2 +
            Math.cos(toRad(a)) * Math.cos(toRad(c)) * Math.sin(dLng / 2) ** 2))
      )
  );
}

const format = (m) => (m >= 1000 ? `${(m / 1000).toFixed(1)}km` : `${m}m`);

const PINK = "#84DEEE";

/* ---------- styles ---------- */

const styles = {
  page: { height: "100%", display: "flex", flexDirection: "column" },
  header: {
    height: 48,
    display: "flex",
    alignItems: "center",
    padding: "0 12px",
    fontWeight: 800,
    borderBottom: "1px solid #eee",
  },
  mapArea: { height: 320, position: "relative" },
  map: { width: "100%", height: "100%" },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 80,
    background: "#fff",
  },
  dropBtn: {
    width: "100%",
    height: 44,
    background: PINK,
    color: "#fff",
    border: "none",
    fontWeight: 800,
  },
  menu: { borderTop: "1px solid #eee" },
  menuItem: {
    width: "100%",
    height: 40,
    border: "none",
    background: "#fff",
  },
  active: { background: PINK, color: "#fff" },

  list: { flex: 1, overflowY: "auto", paddingBottom: 80 },
  card: {
    padding: 12,
    borderBottom: "1px solid #eee",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: { fontWeight: 800 },
  meta: { fontSize: 12, color: "#777" },
  routeBtn: {
    background: PINK,
    border: "none",
    color: "#fff",
    padding: "6px 12px",
    borderRadius: 14,
    fontWeight: 800,
  },
};
