import React, { useRef, useEffect, useState } from 'react';
import { RotateCcw, ZoomIn, ZoomOut, Move, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Brain3DViewerProps {
  originalImage: string;
  heatmapImage?: string;
  detectedRegions?: Array<{
    x: number;
    y: number;
    width: number;
    height: number;
    confidence: number;
    region: string;
  }>;
  className?: string;
}

export const Brain3DViewer: React.FC<Brain3DViewerProps> = ({
  originalImage,
  heatmapImage,
  detectedRegions = [],
  className = ""
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [heatmapOpacity, setHeatmapOpacity] = useState([0.6]);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      console.log('MRI image loaded successfully:', originalImage);
      renderScene(ctx, img);
    };
    img.onerror = (error) => {
      console.error('Failed to load MRI image:', originalImage, error);
      // Render a placeholder or error message
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#666';
      ctx.font = '16px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Image loading failed', canvas.width / 2, canvas.height / 2);
    };
    img.src = originalImage;
  }, [originalImage, rotation, zoom, pan, showHeatmap, heatmapOpacity]);

  const renderScene = (ctx: CanvasRenderingContext2D, image: HTMLImageElement) => {
    const canvas = ctx.canvas;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Apply transformations
    ctx.save();
    ctx.translate(canvas.width / 2 + pan.x, canvas.height / 2 + pan.y);
    ctx.scale(zoom, zoom);
    ctx.rotate((rotation.y * Math.PI) / 180);

    // Create 3D effect with perspective
    const perspective = 1 + Math.sin((rotation.x * Math.PI) / 180) * 0.2;
    ctx.scale(1, perspective);

    // Draw main image
    ctx.drawImage(
      image,
      -image.width / 2,
      -image.height / 2,
      image.width,
      image.height
    );

    // Add depth shadows
    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = '#000';
    ctx.translate(5, 5);
    ctx.fillRect(-image.width / 2, -image.height / 2, image.width, image.height);
    ctx.restore();

    // Render heatmap overlay if available and enabled
    if (heatmapImage && showHeatmap) {
      const heatmap = new Image();
      heatmap.onload = () => {
        ctx.save();
        ctx.globalAlpha = heatmapOpacity[0];
        ctx.globalCompositeOperation = 'multiply';
        ctx.drawImage(
          heatmap,
          -image.width / 2,
          -image.height / 2,
          image.width,
          image.height
        );
        ctx.restore();
      };
      heatmap.onerror = (error) => {
        console.error('Failed to load heatmap image:', heatmapImage, error);
      };
      heatmap.src = heatmapImage;
    }

    // Draw detected regions with 3D highlights
    detectedRegions.forEach((region, index) => {
      ctx.save();
      ctx.strokeStyle = `hsl(${220 + index * 60}, 80%, 60%)`;
      ctx.lineWidth = 3;
      ctx.setLineDash([5, 5]);
      
      // Add glow effect
      ctx.shadowColor = ctx.strokeStyle;
      ctx.shadowBlur = 10;
      
      const x = region.x - image.width / 2;
      const y = region.y - image.height / 2;
      
      ctx.strokeRect(x, y, region.width, region.height);
      
      // Add confidence label
      ctx.fillStyle = ctx.strokeStyle;
      ctx.font = '12px Inter, sans-serif';
      ctx.fillText(
        `${region.region}: ${(region.confidence * 100).toFixed(1)}%`,
        x,
        y - 5
      );
      ctx.restore();
    });

    ctx.restore();
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const deltaX = e.clientX - lastMousePos.x;
    const deltaY = e.clientY - lastMousePos.y;

    if (e.shiftKey) {
      // Pan mode
      setPan(prev => ({
        x: prev.x + deltaX,
        y: prev.y + deltaY
      }));
    } else {
      // Rotate mode
      setRotation(prev => ({
        x: prev.x + deltaY * 0.5,
        y: prev.y + deltaX * 0.5
      }));
    }

    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom(prev => Math.max(0.5, Math.min(3, prev + e.deltaY * -0.001)));
  };

  const resetView = () => {
    setRotation({ x: 0, y: 0 });
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <Card className={`glass-card ${className}`}>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            3D Brain Analysis
          </span>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowHeatmap(!showHeatmap)}
              className="hover:bg-primary/20"
            >
              {showHeatmap ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={resetView}
              className="hover:bg-primary/20"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 3D Canvas */}
        <div className="relative bg-gradient-to-br from-card/50 to-primary/5 rounded-xl p-4 border border-card-border">
          <canvas
            ref={canvasRef}
            width={400}
            height={300}
            className="w-full h-full cursor-grab active:cursor-grabbing rounded-lg"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onWheel={handleWheel}
          />
          
          {/* Controls overlay */}
          <div className="absolute top-4 left-4 bg-card/80 backdrop-blur-sm rounded-lg p-2 space-y-1 text-xs text-muted-foreground">
            <div>Drag: Rotate</div>
            <div>Shift+Drag: Pan</div>
            <div>Scroll: Zoom</div>
          </div>

          {/* Zoom indicator */}
          <div className="absolute bottom-4 right-4 bg-card/80 backdrop-blur-sm rounded-lg px-3 py-1 text-sm font-medium">
            {Math.round(zoom * 100)}%
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-primary">Zoom Level</label>
            <Slider
              value={[zoom]}
              onValueChange={(value) => setZoom(value[0])}
              min={0.5}
              max={3}
              step={0.1}
              className="w-full"
            />
          </div>
          
          {heatmapImage && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary">Heatmap Opacity</label>
              <Slider
                value={heatmapOpacity}
                onValueChange={setHeatmapOpacity}
                min={0}
                max={1}
                step={0.1}
                className="w-full"
              />
            </div>
          )}
        </div>

        {/* Detected Regions */}
        {detectedRegions.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-primary">Detected Regions</h4>
            <div className="grid gap-2">
              {detectedRegions.map((region, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gradient-to-r from-card/30 to-primary/5 rounded-lg border border-card-border"
                >
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: `hsl(${220 + index * 60}, 80%, 60%)` }}
                    />
                    <span className="font-medium">{region.region}</span>
                  </div>
                  <div className="text-sm font-bold text-primary">
                    {(region.confidence * 100).toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};