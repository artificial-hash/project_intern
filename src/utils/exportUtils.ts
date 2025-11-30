import tokml from "tokml";
import * as turf from "@turf/turf";

export const exportAsGeoJSON = (geojson: any) => {
  const dataStr = JSON.stringify(geojson, null, 2);
  const blob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `aoi-${Date.now()}.geojson`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const exportAsKML = (geojson: any) => {
  try {
    const kml = tokml(geojson);
    const blob = new Blob([kml], { type: "application/vnd.google-earth.kml+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `aoi-${Date.now()}.kml`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Error exporting KML:", error);
    throw new Error("Failed to export as KML");
  }
};

export const exportAsShapefile = async (geojson: any) => {
  try {
    // For shapefile export, we'll create a zip file containing the shapefile components
    // This is a simplified version - in production, you'd use a proper shapefile library
    
    // Convert GeoJSON to a format suitable for shapefile
    const features = geojson.features || [geojson];
    
    // Create a simple shapefile representation (this is a mock implementation)
    // In a real application, you'd use a library like shpwrite
    const shapefileData = {
      type: "FeatureCollection",
      features: features.map((feature: any) => ({
        type: "Feature",
        geometry: feature.geometry,
        properties: feature.properties || {},
      })),
    };

    // For now, we'll export as GeoJSON with .shp extension
    // In production, use a proper shapefile library
    const dataStr = JSON.stringify(shapefileData, null, 2);
    const blob = new Blob([dataStr], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `aoi-${Date.now()}.json`; // Note: This would be .zip in production
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    console.warn(
      "Shapefile export is simplified. For full .shp/.shx/.dbf support, use a dedicated library."
    );
  } catch (error) {
    console.error("Error exporting shapefile:", error);
    throw new Error("Failed to export as shapefile");
  }
};
