import { Plus, Minus, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MapControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
}

const MapControls = ({ onZoomIn, onZoomOut, onResetView }: MapControlsProps) => {
  return (
    <div className="absolute left-4 bottom-4 flex flex-col gap-2 z-10">
      <Button
        onClick={onZoomIn}
        size="icon"
        className="h-10 w-10 bg-map-control hover:bg-map-control-hover border border-map-control-border shadow-lg"
        title="Zoom In"
      >
        <Plus className="h-5 w-5" />
      </Button>
      
      <Button
        onClick={onZoomOut}
        size="icon"
        className="h-10 w-10 bg-map-control hover:bg-map-control-hover border border-map-control-border shadow-lg"
        title="Zoom Out"
      >
        <Minus className="h-5 w-5" />
      </Button>
      
      <Button
        onClick={onResetView}
        size="icon"
        className="h-10 w-10 bg-map-control hover:bg-map-control-hover border border-map-control-border shadow-lg"
        title="Reset View"
      >
        <Compass className="h-5 w-5" />
      </Button>
    </div>
  );
};

export default MapControls;
