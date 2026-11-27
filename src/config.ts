export interface LegendItem {
  label: string;
  color: string;
}

export interface MapConfig {
  title: string;
  description: string;
  center: [number, number];
  zoom: number;
  minZoom: number;
  maxZoom: number;
  basemap: {
    url: string;
    attribution: string;
    maxZoom: number;
  };
  /**
   * Relative path to a local GeoJSON or TopoJSON file in `public/data/`
   * (recommended < 5 MB). Example: './data/layer.geojson' or './data/layer.topojson'.
   * Leave empty ('') to display only the basemap.
   */
  dataPath: string;
  /** Optional attribution string for your local vector dataset. */
  dataAttribution: string;
  /** Optional legend entries displayed in the collapsible info panel. */
  legendItems: LegendItem[];
}

export const mapConfig: MapConfig = {
  title: '2D Portfolio Map',
  description:
    'Lightweight Leaflet + OpenStreetMap starter template for local GeoJSON and TopoJSON layers.',
  center: [20, 0],
  zoom: 2,
  minZoom: 2,
  maxZoom: 18,
  basemap: {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  },
  dataPath: '',
  dataAttribution: '',
  legendItems: [],
};
