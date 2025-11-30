import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import MapboxDraw from "@mapbox/mapbox-gl-draw";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import "maplibre-gl/dist/maplibre-gl.css";
import MapControls from "./MapControls";
import { toast } from "sonner";

interface MapViewProps {
  satelliteVisible: boolean;
  streetVisible: boolean;
  drawMode: "point" | "line" | "polygon" | null;
  onDrawModeChange: (mode: "point" | "line" | "polygon" | null) => void;
  onDrawingComplete: (geojson: any) => void;
  shouldClearDrawings: boolean;
  onClearComplete: () => void;
  searchResult: { lng: number; lat: number; name: string } | null;
}

const MapView = ({
  satelliteVisible,
  streetVisible,
  drawMode,
  onDrawModeChange,
  onDrawingComplete,
  shouldClearDrawings,
  onClearComplete,
  searchResult,
}: MapViewProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const draw = useRef<MapboxDraw | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {
          "osm-tiles": {
            type: "raster",
            tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution: '© OpenStreetMap contributors',
          },
          "nrw-satellite": {
            type: "raster",
            tiles: [
              "https://www.wms.nrw.de/geobasis/wms_nw_dop?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&BBOX={bbox-epsg-3857}&CRS=EPSG:3857&WIDTH=256&HEIGHT=256&LAYERS=nw_dop_rgb&STYLES=&FORMAT=image/jpeg&DPI=96&MAP_RESOLUTION=96&FORMAT_OPTIONS=dpi:96&TRANSPARENT=TRUE"
            ],
            tileSize: 256,
            attribution: '© Geobasis NRW',
          },
        },
        layers: [
          {
            id: "osm-base",
            type: "raster",
            source: "osm-tiles",
            minzoom: 0,
            maxzoom: 22,
            layout: {
              visibility: streetVisible ? "visible" : "none",
            },
          },
          {
            id: "nrw-satellite-layer",
            type: "raster",
            source: "nrw-satellite",
            minzoom: 0,
            maxzoom: 22,
            layout: {
              visibility: satelliteVisible ? "visible" : "none",
            },
            paint: {
              "raster-opacity": 0.85,
            },
          },
        ],
      },
      center: [7.5, 51.5],
      zoom: 8,
      pitch: 0,
    });

    // Add navigation controls
    map.current.addControl(
      new maplibregl.NavigationControl({
        showCompass: true,
        showZoom: true,
        visualizePitch: true,
      }),
      "top-right"
    );

    // Add scale control
    map.current.addControl(
      new maplibregl.ScaleControl({
        maxWidth: 200,
        unit: "metric",
      }),
      "bottom-left"
    );

    // Add fullscreen control
    map.current.addControl(new maplibregl.FullscreenControl(), "top-right");

    // Initialize MapboxDraw
    draw.current = new MapboxDraw({
      displayControlsDefault: false,
      controls: {},
      styles: [
        // Polygon fill
        {
          id: "gl-draw-polygon-fill",
          type: "fill",
          filter: ["all", ["==", "$type", "Polygon"], ["!=", "mode", "static"]],
          paint: {
            "fill-color": "hsl(217, 91%, 60%)",
            "fill-outline-color": "hsl(217, 91%, 60%)",
            "fill-opacity": 0.3,
          },
        },
        // Polygon outline
        {
          id: "gl-draw-polygon-stroke",
          type: "line",
          filter: ["all", ["==", "$type", "Polygon"], ["!=", "mode", "static"]],
          layout: {
            "line-cap": "round",
            "line-join": "round",
          },
          paint: {
            "line-color": "hsl(217, 91%, 60%)",
            "line-width": 3,
          },
        },
        // Line
        {
          id: "gl-draw-line",
          type: "line",
          filter: ["all", ["==", "$type", "LineString"], ["!=", "mode", "static"]],
          layout: {
            "line-cap": "round",
            "line-join": "round",
          },
          paint: {
            "line-color": "hsl(217, 91%, 60%)",
            "line-width": 3,
          },
        },
        // Points
        {
          id: "gl-draw-point",
          type: "circle",
          filter: ["all", ["==", "$type", "Point"], ["!=", "mode", "static"]],
          paint: {
            "circle-radius": 8,
            "circle-color": "hsl(217, 91%, 60%)",
            "circle-stroke-color": "#fff",
            "circle-stroke-width": 2,
          },
        },
        // Vertex points
        {
          id: "gl-draw-polygon-and-line-vertex",
          type: "circle",
          filter: ["all", ["==", "meta", "vertex"], ["==", "$type", "Point"]],
          paint: {
            "circle-radius": 6,
            "circle-color": "#fff",
            "circle-stroke-color": "hsl(217, 91%, 60%)",
            "circle-stroke-width": 2,
          },
        },
      ],
    });

    map.current.addControl(draw.current as any);

    // Drawing event listeners
    map.current.on("draw.create", (e) => {
      const features = draw.current?.getAll();
      if (features) {
        console.log("Drawing created:", features);
        onDrawingComplete(features);
        toast.success("Drawing completed!");
      }
      onDrawModeChange(null);
    });

    map.current.on("draw.update", (e) => {
      const features = draw.current?.getAll();
      if (features) {
        console.log("Drawing updated:", features);
        onDrawingComplete(features);
      }
    });

    map.current.on("load", () => {
      setMapLoaded(true);
      console.log("Map loaded successfully with WMS satellite layer");
    });

    map.current.on("error", (e) => {
      console.error("Map error:", e);
    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  // Handle layer visibility changes
  useEffect(() => {
    if (!map.current || !mapLoaded) return;

    map.current.setLayoutProperty(
      "nrw-satellite-layer",
      "visibility",
      satelliteVisible ? "visible" : "none"
    );
  }, [satelliteVisible, mapLoaded]);

  useEffect(() => {
    if (!map.current || !mapLoaded) return;

    map.current.setLayoutProperty(
      "osm-base",
      "visibility",
      streetVisible ? "visible" : "none"
    );
  }, [streetVisible, mapLoaded]);

  // Handle draw mode changes
  useEffect(() => {
    if (!draw.current || !mapLoaded) return;

    if (drawMode === "point") {
      draw.current.changeMode("draw_point");
    } else if (drawMode === "line") {
      draw.current.changeMode("draw_line_string");
    } else if (drawMode === "polygon") {
      draw.current.changeMode("draw_polygon");
    } else {
      draw.current.changeMode("simple_select");
    }
  }, [drawMode, mapLoaded]);

  // Handle clear drawings
  useEffect(() => {
    if (!draw.current || !shouldClearDrawings) return;

    draw.current.deleteAll();
    console.log("All drawings cleared");
    toast.info("All drawings cleared");
    onClearComplete();
  }, [shouldClearDrawings, onClearComplete]);

  // Handle search results
  useEffect(() => {
    if (!map.current || !searchResult) return;

    map.current.flyTo({
      center: [searchResult.lng, searchResult.lat],
      zoom: 14,
      duration: 2000,
      essential: true,
    });

    // Add a marker for the search result
    new maplibregl.Marker({ color: "hsl(217, 91%, 60%)" })
      .setLngLat([searchResult.lng, searchResult.lat])
      .setPopup(
        new maplibregl.Popup().setHTML(
          `<div class="p-2"><strong>${searchResult.name}</strong></div>`
        )
      )
      .addTo(map.current)
      .togglePopup();
  }, [searchResult]);

  const handleZoomIn = () => {
    if (map.current) {
      map.current.zoomIn();
    }
  };

  const handleZoomOut = () => {
    if (map.current) {
      map.current.zoomOut();
    }
  };

  const handleResetView = () => {
    if (map.current) {
      map.current.flyTo({
        center: [7.5, 51.5],
        zoom: 8,
        pitch: 0,
        bearing: 0,
        duration: 1500,
      });
    }
  };

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="absolute inset-0" />
      
      {mapLoaded && (
        <MapControls
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onResetView={handleResetView}
        />
      )}
      
      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm">
          <div className="text-center space-y-3">
            <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm font-medium text-foreground">Loading map...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;
