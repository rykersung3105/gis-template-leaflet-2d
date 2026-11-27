import type { Feature, FeatureCollection, GeoJsonObject } from 'geojson';
import { feature as topojsonToFeature } from 'topojson-client';
import type { GeometryObject, Topology } from 'topojson-specification';

function isTopology(data: unknown): data is Topology {
  return (
    typeof data === 'object' &&
    data !== null &&
    'type' in data &&
    (data as { type: unknown }).type === 'Topology' &&
    'objects' in data &&
    typeof (data as { objects: unknown }).objects === 'object' &&
    (data as { objects: unknown }).objects !== null
  );
}

/**
 * Loads a local GeoJSON or TopoJSON file and returns a Leaflet-compatible GeoJSON object.
 */
export async function loadVectorData(
  dataPath: string,
  signal?: AbortSignal,
): Promise<GeoJsonObject> {
  const response = await fetch(dataPath, { signal });
  if (!response.ok) {
    throw new Error(`Failed to load data (${response.status} ${response.statusText})`);
  }

  const raw: unknown = await response.json();

  if (isTopology(raw)) {
    const features: Feature[] = [];
    for (const key of Object.keys(raw.objects)) {
      const converted = topojsonToFeature(raw, raw.objects[key] as GeometryObject);
      if (converted.type === 'FeatureCollection') {
        features.push(...converted.features);
      } else {
        features.push(converted);
      }
    }
    const collection: FeatureCollection = {
      type: 'FeatureCollection',
      features,
    };
    return collection;
  }

  return raw as GeoJsonObject;
}
