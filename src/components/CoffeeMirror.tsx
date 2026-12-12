"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import type { Map as LeafletMap, Marker, TileLayer } from "leaflet";
import {
  ChevronLeft, Coffee, Heart, Layers, LocateFixed, MapPin,
  Minus, PanelLeft, Plus, Search, X,
} from "lucide-react";
import { COFFEE_REGIONS, type CoffeeRegionId, type CoffeeShop } from "~/lib/coffee-shops";
import "leaflet/dist/leaflet.css";

type MapStyle = "street" | "satellite";

const tiles: Record<MapStyle, { url: string; attribution: string }> = {
  street: {
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  satellite: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Tiles &copy; Esri",
  },
};

const FAVORITES_KEY = "coffee-map-favorites";
const categories = ["All", "Coffee first", "Coffee & food", "Campus", "Quick stop"] as const;
type CategoryFilter = typeof categories[number];

function shopImage(shop: CoffeeShop) {
  return shop.image ? `/coffee/shops/${shop.image}.jpg` : shop.imageUrl ?? null;
}

function milesBetween(a: CoffeeShop, b: CoffeeShop) {
  const lat = ((b.lat - a.lat) * Math.PI) / 180;
  const lng = ((b.lng - a.lng) * Math.PI) / 180;
  const arc = Math.sin(lat / 2) ** 2 + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(lng / 2) ** 2;
  return 3958.8 * 2 * Math.atan2(Math.sqrt(arc), Math.sqrt(1 - arc));
}

export function CoffeeMirror() {
  const [regionId, setRegionId] = useState<CoffeeRegionId>("lewisburg");
  const [selected, setSelected] = useState<CoffeeShop | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [style, setStyle] = useState<MapStyle>("street");
  const [styleOpen, setStyleOpen] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);
  const [locationError, setLocationError] = useState("");
  const mapElement = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const tileLayer = useRef<TileLayer | null>(null);
  const markers = useRef(new Map<number, Marker>());
  const region = COFFEE_REGIONS[regionId];
  const filtered = useMemo(() => region.shops.filter((shop) =>
    (category === "All" || shop.category === category) &&
    `${shop.name} ${shop.address} ${shop.description} ${shop.neighborhood} ${shop.category}`.toLowerCase().includes(query.toLowerCase().trim()),
  ), [category, query, region]);
  const favoriteShops = filtered.filter((shop) => favorites.includes(shop.id));
  const otherShops = filtered.filter((shop) => !favorites.includes(shop.id));
  const nearby = selected ? region.shops.filter((shop) => shop.id !== selected.id).sort((a, b) => milesBetween(selected, a) - milesBetween(selected, b)).slice(0, 3) : [];

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const savedRegion = new URLSearchParams(window.location.search).get("city");
      if (savedRegion === "boston") setRegionId("boston");
      try {
        const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? localStorage.getItem("lewisburg-coffee-favorites") ?? "[]") as unknown;
        if (Array.isArray(saved)) setFavorites(saved.filter((id): id is number => typeof id === "number"));
      } catch {
        setFavorites([]);
      }
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let resizeObserver: ResizeObserver | undefined;
    const savedMarkers = markers.current;
    import("leaflet").then((L) => {
      if (cancelled || !mapElement.current) return;
      const initialRegion = COFFEE_REGIONS.lewisburg;
      const instance = L.map(mapElement.current, {
        center: initialRegion.center, zoom: initialRegion.zoom, zoomControl: false,
      });
      map.current = instance;
      resizeObserver = new ResizeObserver(() => instance.invalidateSize());
      resizeObserver.observe(mapElement.current);
      requestAnimationFrame(() => instance.invalidateSize());
      setMapReady(true);
    }).catch(() => { if (!cancelled) setMapFailed(true); });
    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      map.current?.remove();
      map.current = null;
      tileLayer.current = null;
      savedMarkers.clear();
    };
  }, []);

  useEffect(() => {
    if (!mapReady || !map.current) return;
    let cancelled = false;
    const instance = map.current;
    const existingMarkers = markers.current;
    existingMarkers.forEach((marker) => marker.remove());
    existingMarkers.clear();
    instance.flyTo(region.center, region.zoom, { duration: 0.65 });
    import("leaflet").then((L) => {
      if (cancelled) return;
      filtered.forEach((shop) => {
        const marker = L.marker([shop.lat, shop.lng], {
          title: shop.name,
          icon: L.divIcon({ className: "coffee-mirror-pin", html: "<span></span>", iconSize: [19, 19], iconAnchor: [9, 9] }),
        }).addTo(instance);
        marker.bindTooltip(shop.name);
        marker.on("click", () => { setSelected(shop); setDrawerOpen(true); });
        existingMarkers.set(shop.id, marker);
      });
    }).catch(() => { if (!cancelled) setMapFailed(true); });
    return () => { cancelled = true; };
  }, [filtered, mapReady, region]);

  useEffect(() => {
    if (!mapReady || !map.current) return;
    let cancelled = false;
    const instance = map.current;
    import("leaflet").then((L) => {
      if (cancelled) return;
      tileLayer.current?.remove();
      tileLayer.current = L.tileLayer(tiles[style].url, {
        attribution: tiles[style].attribution, maxZoom: 19,
      }).addTo(instance);
    }).catch(() => { if (!cancelled) setMapFailed(true); });
    return () => { cancelled = true; };
  }, [mapReady, style]);

  useEffect(() => {
    if (!selected || !map.current) return;
    const instance = map.current;
    const target = instance.project([selected.lat, selected.lng], 16);
    const offset = window.innerWidth >= 640 && drawerOpen ? 190 : 0;
    instance.flyTo(instance.unproject(target.subtract([offset, 0]), 16), 16, { duration: 0.75 });
    markers.current.forEach((marker, id) => marker.getElement()?.classList.toggle("is-selected", id === selected.id));
  }, [selected, drawerOpen]);

  function changeRegion(next: CoffeeRegionId) {
    if (next === regionId) return;
    setSelected(null);
    setQuery("");
    setCategory("All");
    setRegionId(next);
    setDrawerOpen(true);
    const url = new URL(window.location.href);
    if (next === "lewisburg") url.searchParams.delete("city");
    else url.searchParams.set("city", next);
    window.history.replaceState(null, "", url);
  }

  function toggleFavorite(id: number) {
    setFavorites((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      return next;
    });
  }

  function locate() {
    setLocationError("");
    if (!navigator.geolocation) { setLocationError("Location is unavailable in this browser."); return; }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => map.current?.flyTo([coords.latitude, coords.longitude], 16),
      () => setLocationError("Couldn’t get your location."),
    );
  }

  const selectedImage = selected && shopImage(selected);

  return (
    <div className={`coffee-mirror ${style === "satellite" ? "is-satellite" : ""}`}>
      <div ref={mapElement} className="coffee-mirror-map" role="region" aria-label={`Interactive map of coffee shops in ${region.label}`} />
      {mapFailed && <p className="coffee-mirror-map-error">The map could not load. You can still browse the coffee shops.</p>}

      <header className="coffee-mirror-header">
        <div className="coffee-mirror-brand"><Coffee size={22} aria-hidden="true" /><span><strong>Coffee, mapped.</strong><small>{region.subtitle}</small></span></div>
        <nav className="coffee-mirror-regions" aria-label="Coffee map city">
          {(["lewisburg", "boston"] as const).map((id) => (
            <button key={id} type="button" aria-current={regionId === id ? "page" : undefined} onClick={() => changeRegion(id)}>{id === "lewisburg" ? "Lewisburg" : "Boston"}</button>
          ))}
        </nav>
        <button className={`coffee-mirror-icon-button ${drawerOpen ? "is-active" : ""}`} type="button" onClick={() => { setDrawerOpen((open) => !open); setSelected(null); }} aria-label="Toggle coffee shop list" aria-expanded={drawerOpen}><PanelLeft size={20} /></button>
      </header>

      <aside className={`coffee-mirror-drawer ${drawerOpen || selected ? "is-open" : ""}`} aria-label={`${region.label} coffee shops`}>
        {selected ? (
          <div className="coffee-mirror-detail">
            <div className="coffee-mirror-photo">
              <Image src={selectedImage ?? region.coverImage} alt={selected.imageAlt ?? selected.name} fill sizes="(max-width: 640px) 100vw, 400px" unoptimized={Boolean(selected.imageUrl)} />
              {selected.photoCredit && <span className="coffee-mirror-photo-credit">{selected.photoSource ? <a href={selected.photoSource} target="_blank" rel="noreferrer">Photo: {selected.photoCredit} ↗</a> : `Photo: ${selected.photoCredit}`}</span>}
            </div>
            <div className="coffee-mirror-detail-actions">
              <button type="button" onClick={() => toggleFavorite(selected.id)} aria-label={favorites.includes(selected.id) ? "Remove favorite" : "Add favorite"}><Heart size={18} fill={favorites.includes(selected.id) ? "currentColor" : "none"} /></button>
              <button type="button" onClick={() => setSelected(null)} aria-label="Back to coffee shops"><ChevronLeft size={20} /></button>
              <button type="button" onClick={() => { setSelected(null); setDrawerOpen(false); }} aria-label="Close panel"><X size={19} /></button>
            </div>
            <div className="coffee-mirror-detail-copy">
              <p className="coffee-mirror-overline">{selected.neighborhood} · {selected.category}</p>
              <h2>{selected.name}</h2>
              <p className="coffee-mirror-address"><MapPin size={17} /> {selected.address}</p>
              <p>{selected.description}</p>
              <a className="coffee-mirror-directions" href={`https://www.google.com/maps/dir/?api=1&destination=${selected.lat},${selected.lng}`} target="_blank" rel="noreferrer">Get directions ↗</a>
              <div className="coffee-mirror-detail-links"><a href={selected.website} target="_blank" rel="noreferrer">Website ↗</a>{selected.phone && <a href={`tel:${selected.phone.replace(/[^+\d]/g, "")}`}>Call</a>}</div>
              <div className="coffee-mirror-nearby">
                <p className="coffee-mirror-overline">Around the corner</p>
                {nearby.map((shop) => <button key={shop.id} type="button" onClick={() => setSelected(shop)}>
                  <span className="coffee-mirror-nearby-image">{shopImage(shop) ? <Image src={shopImage(shop)!} alt="" fill sizes="52px" unoptimized={Boolean(shop.imageUrl)} /> : <Coffee size={21} strokeWidth={1.5} aria-hidden="true" />}</span>
                  <span><strong>{shop.name}</strong><small>{milesBetween(selected, shop).toFixed(1)} mi away · {shop.neighborhood}</small></span><span aria-hidden="true">↗</span>
                </button>)}
              </div>
            </div>
          </div>
        ) : (
          <div className="coffee-mirror-discovery">
            <div className="coffee-mirror-city-art">
              <Image src={region.coverImage} alt={region.coverAlt} fill priority sizes="(max-width: 640px) 100vw, 405px" unoptimized={region.coverImage.startsWith("http")} />
              <span>{region.coverCaption}</span>
            </div>
            <div className="coffee-mirror-discovery-top">
              <p className="coffee-mirror-overline">A little field guide · {region.shops.length} places</p>
              <h2>{region.label}</h2>
              <p className="coffee-mirror-discovery-subtitle">{region.introduction}</p>
              <label className="coffee-mirror-search"><Search size={17} /><input type="search" placeholder="Find a coffee shop" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search coffee shops" /></label>
            </div>
            {!query && category === "All" && <div className="coffee-mirror-featured">
              <p className="coffee-mirror-list-label">Start here</p>
              <div className="coffee-mirror-featured-track">{region.picks.map((id) => {
                const shop = region.shops.find((item) => item.id === id);
                return shop ? <button key={id} type="button" className="coffee-mirror-feature-card" onClick={() => setSelected(shop)}>
                  <span className="coffee-mirror-feature-image"><Image src={shopImage(shop) ?? region.coverImage} alt="" fill sizes="155px" unoptimized={Boolean(shop.imageUrl)} /></span>
                  <strong>{shop.name}</strong><small>{shop.neighborhood} ↗</small>
                </button> : null;
              })}</div>
            </div>}
            <div className="coffee-mirror-results-head">
              <div className="coffee-mirror-filters" role="group" aria-label="Filter coffee shops by kind">
                {categories.map((option) => <button key={option} type="button" aria-pressed={category === option} onClick={() => setCategory(option)}>{option}</button>)}
              </div>
              <p className="coffee-mirror-list-label">{filtered.length} {filtered.length === 1 ? "place" : "places"} to explore</p>
            </div>
            <div className="coffee-mirror-list">
              {favoriteShops.length > 0 && <><p className="coffee-mirror-list-label">Saved places</p>{favoriteShops.map((shop) => <ShopRow key={shop.id} shop={shop} favorite onSelect={setSelected} onFavorite={toggleFavorite} />)}<hr /></>}
              {favoriteShops.length > 0 && otherShops.length > 0 && <p className="coffee-mirror-list-label">Other places</p>}
              {otherShops.map((shop) => <ShopRow key={shop.id} shop={shop} favorite={false} onSelect={setSelected} onFavorite={toggleFavorite} />)}
              {filtered.length === 0 && <p className="coffee-mirror-empty">No places match this search. Try another category or term.</p>}
            </div>
          </div>
        )}
      </aside>

      <div className="coffee-mirror-controls">
        {locationError && <span className="coffee-mirror-location-error" role="status">{locationError}</span>}
        <button type="button" onClick={locate} aria-label="Find my location"><LocateFixed size={20} /></button>
        <button type="button" onClick={() => map.current?.zoomIn()} aria-label="Zoom in"><Plus size={20} /></button>
        <button type="button" onClick={() => map.current?.zoomOut()} aria-label="Zoom out"><Minus size={20} /></button>
        <div className="coffee-mirror-style-wrap">
          <button type="button" onClick={() => setStyleOpen((open) => !open)} aria-label="Change map style" aria-expanded={styleOpen}><Layers size={20} /></button>
          {styleOpen && <div className="coffee-mirror-style-menu">{(["street", "satellite"] as const).map((option) => <button key={option} type="button" aria-pressed={style === option} onClick={() => { setStyle(option); setStyleOpen(false); }}>{option.charAt(0).toUpperCase() + option.slice(1)}</button>)}</div>}
        </div>
      </div>
      <footer className="coffee-mirror-footer"><span>Curated by Sean O’Connor</span><span>Locations checked September 2026</span></footer>
    </div>
  );
}

function ShopRow({ shop, favorite, onSelect, onFavorite }: { shop: CoffeeShop; favorite: boolean; onSelect: (shop: CoffeeShop) => void; onFavorite: (id: number) => void }) {
  const image = shopImage(shop);
  return <div className="coffee-mirror-row"><button type="button" className="coffee-mirror-row-main" onClick={() => onSelect(shop)}>{image ? <Image src={image} alt="" width={62} height={62} unoptimized={Boolean(shop.imageUrl)} /> : <span className="coffee-mirror-row-icon"><Coffee size={26} strokeWidth={1.35} aria-hidden="true" /></span>}<span className="coffee-mirror-row-copy"><strong>{shop.name}</strong><small>{shop.neighborhood} · {shop.category}</small></span></button><button type="button" className="coffee-mirror-favorite" onClick={() => onFavorite(shop.id)} aria-label={favorite ? `Remove ${shop.name} from favorites` : `Add ${shop.name} to favorites`}><Heart size={17} fill={favorite ? "currentColor" : "none"} /></button></div>;
}
