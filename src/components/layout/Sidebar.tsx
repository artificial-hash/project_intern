import { useState } from "react";
import { ChevronRight, Layers, Image, MapPin, Ruler, Navigation, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface SidebarProps {
  satelliteVisible: boolean;
  setSatelliteVisible: (visible: boolean) => void;
  streetVisible: boolean;
  setStreetVisible: (visible: boolean) => void;
  drawMode: "point" | "line" | "polygon" | null;
  setDrawMode: (mode: "point" | "line" | "polygon" | null) => void;
  onClearDrawings: () => void;
  onExport: (format: "geojson" | "kml" | "shp") => void;
  hasDrawings: boolean;
}

const Sidebar = ({
  satelliteVisible,
  setSatelliteVisible,
  streetVisible,
  setStreetVisible,
  drawMode,
  setDrawMode,
  onClearDrawings,
  onExport,
  hasDrawings,
}: SidebarProps) => {
  return (
    <aside className="w-80 bg-sidebar border-r border-sidebar-border flex flex-col shadow-lg">
      <div className="p-4 border-b border-sidebar-border">
        <h2 className="text-lg font-semibold text-sidebar-foreground flex items-center gap-2">
          <Layers className="h-5 w-5 text-sidebar-primary" />
          Layer Control
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Base Layers Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-sidebar-foreground/70 uppercase tracking-wide">
            Base Layers
          </h3>
          
          <div className="bg-sidebar-accent rounded-lg p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Image className="h-4 w-4 text-sidebar-primary" />
                <Label htmlFor="satellite-layer" className="text-sm font-medium text-sidebar-foreground cursor-pointer">
                  Satellite Imagery
                </Label>
              </div>
              <Switch
                id="satellite-layer"
                checked={satelliteVisible}
                onCheckedChange={setSatelliteVisible}
              />
            </div>
            
            {satelliteVisible && (
              <div className="pl-7 text-xs text-sidebar-foreground/60">
                WMS: NRW Geoserver - DOP
              </div>
            )}

            <Separator className="bg-sidebar-border/50" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Navigation className="h-4 w-4 text-sidebar-primary" />
                <Label htmlFor="street-layer" className="text-sm font-medium text-sidebar-foreground cursor-pointer">
                  Street Map
                </Label>
              </div>
              <Switch
                id="street-layer"
                checked={streetVisible}
                onCheckedChange={setStreetVisible}
              />
            </div>
            
            {streetVisible && (
              <div className="pl-7 text-xs text-sidebar-foreground/60">
                OpenStreetMap Base Layer
              </div>
            )}
          </div>
        </div>

        <Separator className="bg-sidebar-border" />

        {/* Drawing Tools Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-sidebar-foreground/70 uppercase tracking-wide">
            Drawing Tools
          </h3>
          
          <div className="space-y-2">
            <Button
              variant={drawMode === "point" ? "default" : "outline"}
              className="w-full justify-start text-sidebar-foreground border-sidebar-border hover:bg-sidebar-accent"
              onClick={() => setDrawMode(drawMode === "point" ? null : "point")}
              data-testid="draw-point-btn"
            >
              <MapPin className="h-4 w-4 mr-2" />
              {drawMode === "point" ? "Drawing Point..." : "Draw Point"}
            </Button>
            
            <Button
              variant={drawMode === "line" ? "default" : "outline"}
              className="w-full justify-start text-sidebar-foreground border-sidebar-border hover:bg-sidebar-accent"
              onClick={() => setDrawMode(drawMode === "line" ? null : "line")}
              data-testid="draw-line-btn"
            >
              <Ruler className="h-4 w-4 mr-2" />
              {drawMode === "line" ? "Drawing Line..." : "Draw Line"}
            </Button>

            <Button
              variant={drawMode === "polygon" ? "default" : "outline"}
              className="w-full justify-start text-sidebar-foreground border-sidebar-border hover:bg-sidebar-accent"
              onClick={() => setDrawMode(drawMode === "polygon" ? null : "polygon")}
              data-testid="draw-polygon-btn"
            >
              <Ruler className="h-4 w-4 mr-2" />
              {drawMode === "polygon" ? "Drawing Polygon..." : "Draw Polygon"}
            </Button>

            <Button
              variant="destructive"
              className="w-full justify-start"
              onClick={onClearDrawings}
              disabled={!hasDrawings}
              data-testid="clear-drawings-btn"
            >
              Clear All Drawings
            </Button>
          </div>
        </div>

        <Separator className="bg-sidebar-border" />

        {/* Export Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-sidebar-foreground/70 uppercase tracking-wide">
            Export Data
          </h3>
          
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start text-sidebar-foreground border-sidebar-border hover:bg-sidebar-accent"
              onClick={() => onExport("geojson")}
              disabled={!hasDrawings}
              data-testid="export-geojson-btn"
            >
              <Download className="h-4 w-4 mr-2" />
              Export as GeoJSON
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-start text-sidebar-foreground border-sidebar-border hover:bg-sidebar-accent"
              onClick={() => onExport("kml")}
              disabled={!hasDrawings}
              data-testid="export-kml-btn"
            >
              <Download className="h-4 w-4 mr-2" />
              Export as KML
            </Button>

            <Button
              variant="outline"
              className="w-full justify-start text-sidebar-foreground border-sidebar-border hover:bg-sidebar-accent"
              onClick={() => onExport("shp")}
              disabled={!hasDrawings}
              data-testid="export-shp-btn"
            >
              <Download className="h-4 w-4 mr-2" />
              Export as Shapefile
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className="w-full justify-between text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <span className="text-sm">Collapse Panel</span>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </aside>
  );
};

export default Sidebar;
