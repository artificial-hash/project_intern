import MainLayout from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings as SettingsIcon, Globe, Palette, Zap } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Settings = () => {
  return (
    <MainLayout>
      <div className="h-full overflow-y-auto bg-muted/30 p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <SettingsIcon className="h-8 w-8 text-primary" />
              Settings
            </h1>
            <p className="text-muted-foreground">
              Configure application preferences and map settings
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" />
                Map Settings
              </CardTitle>
              <CardDescription>
                Configure default map behavior and appearance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="satellite-default">
                    Enable Satellite by Default
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Show satellite imagery when loading the map
                  </p>
                </div>
                <Switch id="satellite-default" defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="3d-terrain">
                    Enable 3D Terrain
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Display elevation data in 3D
                  </p>
                </div>
                <Switch id="3d-terrain" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="coordinate-system">
                  Coordinate System
                </Label>
                <Select defaultValue="wgs84">
                  <SelectTrigger id="coordinate-system">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="wgs84">WGS 84 (EPSG:4326)</SelectItem>
                    <SelectItem value="epsg3857">Web Mercator (EPSG:3857)</SelectItem>
                    <SelectItem value="epsg25832">ETRS89 / UTM 32N (EPSG:25832)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-primary" />
                Appearance
              </CardTitle>
              <CardDescription>
                Customize the application theme and colors
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="theme">Theme</Label>
                <Select defaultValue="light">
                  <SelectTrigger id="theme">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Performance
              </CardTitle>
              <CardDescription>
                Optimize application performance and rendering
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="hardware-acceleration">
                    Hardware Acceleration
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Use GPU for faster map rendering
                  </p>
                </div>
                <Switch id="hardware-acceleration" defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="tile-caching">
                    Enable Tile Caching
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Cache map tiles for offline use
                  </p>
                </div>
                <Switch id="tile-caching" defaultChecked />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default Settings;
