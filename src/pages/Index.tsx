import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import Sidebar from "@/components/layout/Sidebar";
import MapView from "@/components/map/MapView";
import { exportAsGeoJSON, exportAsKML, exportAsShapefile } from "@/utils/exportUtils";
import { toast } from "sonner";

const Index = () => {
  const [satelliteVisible, setSatelliteVisible] = useState(true);
  const [streetVisible, setStreetVisible] = useState(true);
  const [drawMode, setDrawMode] = useState<"point" | "line" | "polygon" | null>(null);
  const [currentDrawing, setCurrentDrawing] = useState<any>(null);
  const [shouldClearDrawings, setShouldClearDrawings] = useState(false);
  const [searchResult, setSearchResult] = useState<{ lng: number; lat: number; name: string } | null>(null);

  const handleDrawingComplete = (geojson: any) => {
    setCurrentDrawing(geojson);
    console.log("Drawing GeoJSON:", JSON.stringify(geojson, null, 2));
  };

  const handleClearDrawings = () => {
    setShouldClearDrawings(true);
    setCurrentDrawing(null);
  };

  const handleClearComplete = () => {
    setShouldClearDrawings(false);
  };

  const handleExport = async (format: "geojson" | "kml" | "shp") => {
    if (!currentDrawing || !currentDrawing.features || currentDrawing.features.length === 0) {
      toast.error("No drawings to export");
      return;
    }

    try {
      switch (format) {
        case "geojson":
          exportAsGeoJSON(currentDrawing);
          toast.success("Exported as GeoJSON");
          break;
        case "kml":
          exportAsKML(currentDrawing);
          toast.success("Exported as KML");
          break;
        case "shp":
          await exportAsShapefile(currentDrawing);
          toast.success("Exported as Shapefile (JSON format)");
          break;
      }
    } catch (error) {
      toast.error(`Failed to export as ${format.toUpperCase()}`);
      console.error("Export error:", error);
    }
  };

  const handleSearchResult = (result: { lng: number; lat: number; name: string }) => {
    setSearchResult(result);
    toast.success(`Found: ${result.name}`);
  };

  return (
    <MainLayout onSearchResult={handleSearchResult}>
      <Sidebar
        satelliteVisible={satelliteVisible}
        setSatelliteVisible={setSatelliteVisible}
        streetVisible={streetVisible}
        setStreetVisible={setStreetVisible}
        drawMode={drawMode}
        setDrawMode={setDrawMode}
        onClearDrawings={handleClearDrawings}
        onExport={handleExport}
        hasDrawings={currentDrawing?.features?.length > 0}
      />
      <MapView
        satelliteVisible={satelliteVisible}
        streetVisible={streetVisible}
        drawMode={drawMode}
        onDrawModeChange={setDrawMode}
        onDrawingComplete={handleDrawingComplete}
        shouldClearDrawings={shouldClearDrawings}
        onClearComplete={handleClearComplete}
        searchResult={searchResult}
      />
    </MainLayout>
  );
};

export default Index;
