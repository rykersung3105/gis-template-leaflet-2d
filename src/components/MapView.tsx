import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { MapConfig } from '../config';
import { loadVectorData } from '../utils/loadVectorData';
import { InfoPanel, type DataStatus } from './InfoPanel';

interface MapViewProps {
  config: MapConfig;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildGenericPopup(properties: Record<string, unknown> | null | undefined): string | null {
  if (!properties) return null;
  const entries = Object.entries(properties).filter(
    ([, val]) => val !== null && val !== undefined && val !== '',
  );
  if (entries.length === 0) return null;

  const rows = entries
    .map(
      ([key, val]) =>
        `<tr><th>${escapeHtml(key)}</th><td>${escapeHtml(String(val))}</td></tr>`,
    )
    .join('');

  return `<table class="feature-popup-table"><tbody>${rows}</tbody></table>`;
}

export function MapView({ config }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const [dataStatus, setDataStatus] = useState<DataStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const map = L.map(container, {
      center: config.center,
      zoom: config.zoom,
      minZoom: config.minZoom,
      maxZoom: config.maxZoom,
      zoomControl: true,
    });
    mapRef.current = map;

    const tileLayer = L.tileLayer(config.basemap.url, {
      attribution: config.basemap.attribution,
      maxZoom: config.basemap.maxZoom,
    });
    tileLayer.addTo(map);

    if (config.dataAttribution) {
      map.attributionControl.addAttribution(config.dataAttribution);
    }

    const abortController = new AbortController();
    let vectorLayer: L.GeoJSON | null = null;

    if (config.dataPath.trim()) {
      setDataStatus('loading');
      setErrorMessage(null);

      loadVectorData(config.dataPath, abortController.signal)
        .then((geojson) => {
          if (abortController.signal.aborted) return;

          vectorLayer = L.geoJSON(geojson, {
            style: () => ({
              color: '#334155',
              weight: 1.5,
              opacity: 0.9,
              fillColor: '#64748b',
              fillOpacity: 0.25,
            }),
            pointToLayer: (_feature, latlng) =>
              L.circleMarker(latlng, {
                radius: 5,
                color: '#1e293b',
                weight: 1.5,
                fillColor: '#64748b',
                fillOpacity: 0.75,
              }),
            onEachFeature: (feature, layer) => {
              const html = buildGenericPopup(
                feature.properties as Record<string, unknown> | null | undefined,
              );
              if (html) {
                layer.bindPopup(html, { maxWidth: 280 });
              }
            },
          });

          vectorLayer.addTo(map);

          const bounds = vectorLayer.getBounds();
          if (bounds.isValid()) {
            map.fitBounds(bounds, { padding: [24, 24] });
          }

          setDataStatus('loaded');
        })
        .catch((err: unknown) => {
          if (abortController.signal.aborted) return;
          setDataStatus('error');
          setErrorMessage(err instanceof Error ? err.message : 'Unable to load map data.');
        });
    } else {
      setDataStatus('idle');
      setErrorMessage(null);
    }

    return () => {
      abortController.abort();
      if (vectorLayer) {
        vectorLayer.remove();
        vectorLayer = null;
      }
      map.remove();
      mapRef.current = null;
    };
  }, [config]);

  return (
    <main className="map-shell">
      <div
        ref={containerRef}
        className="map-canvas"
        role="region"
        aria-label={config.title}
      />
      <InfoPanel
        title={config.title}
        description={config.description}
        legendItems={config.legendItems}
        dataStatus={dataStatus}
        errorMessage={errorMessage}
      />
    </main>
  );
}
