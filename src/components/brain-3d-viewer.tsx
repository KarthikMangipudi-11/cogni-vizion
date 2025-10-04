import React, { useRef, useEffect, useState } from 'react';
import { RotateCcw, ZoomIn, Move, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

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

    // Draw detected regions with red highlights (no labels)
    detectedRegions.forEach((region) => {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 50, 50, 0.8)'; // Red color
      ctx.fillStyle = 'rgba(255, 50, 50, 0.2)'; // Semi-transparent red fill
      ctx.lineWidth = 3;
      
      // Add glow effect
      ctx.shadowColor = 'rgba(255, 50, 50, 0.8)';
      ctx.shadowBlur = 15;
      
      const x = region.x - image.width / 2;
      const y = region.y - image.height / 2;
      
      // Fill the region with semi-transparent red
      ctx.fillRect(x, y, region.width, region.height);
      
      // Draw red border
      ctx.strokeRect(x, y, region.width, region.height);
      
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
    <div className={`glass-card p-6 space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            3D Brain Analysis
          </h3>
          <p className="text-sm text-muted-foreground">
            Areas requiring attention are highlighted in red • Drag to rotate • Scroll to zoom
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowHeatmap(!showHeatmap)}
            className="hover:bg-primary/20 hover:text-primary transition-all duration-300 group"
            title={showHeatmap ? "Hide heatmap" : "Show heatmap"}
          >
            {showHeatmap ? (
              <Eye className="w-5 h-5 group-hover:scale-110 transition-transform" />
            ) : (
              <EyeOff className="w-5 h-5 group-hover:scale-110 transition-transform" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={resetView}
            className="hover:bg-secondary/20 hover:text-secondary transition-all duration-300 group"
            title="Reset view"
          >
            <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
          </Button>
        </div>
      </div>

      {/* 3D Canvas Viewer */}
      <div className="relative rounded-2xl overflow-hidden border border-primary/20 bg-gradient-to-br from-card/50 via-primary/5 to-secondary/5 shadow-xl">
        {/* Animated background glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 animate-pulse-glow pointer-events-none" />
        
        <div className="relative p-6">
          <canvas
            ref={canvasRef}
            width={800}
            height={600}
            className="w-full h-auto rounded-xl cursor-grab active:cursor-grabbing shadow-2xl transition-all duration-300 hover:shadow-primary/20 hover:shadow-2xl"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onWheel={handleWheel}
            style={{
              maxHeight: '600px',
              objectFit: 'contain'
            }}
          />
          
          {/* Controls overlay - Redesigned */}
          <div className="absolute top-8 left-8 bg-card/95 backdrop-blur-md rounded-xl px-4 py-3 border border-primary/20 shadow-lg">
            <div className="space-y-2 text-xs font-medium">
              <div className="flex items-center gap-2 text-primary">
                <Move className="w-3.5 h-3.5" />
                <span>Drag: Rotate</span>
              </div>
              <div className="flex items-center gap-2 text-secondary">
                <Move className="w-3.5 h-3.5" />
                <span>Shift+Drag: Pan</span>
              </div>
              <div className="flex items-center gap-2 text-accent">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Scroll: Zoom</span>
              </div>
            </div>
          </div>

          {/* Zoom indicator - Redesigned */}
          <div className="absolute bottom-8 right-8 bg-gradient-to-r from-primary/90 to-secondary/90 backdrop-blur-md rounded-xl px-4 py-2 border border-primary/30 shadow-lg">
            <div className="text-lg font-bold text-primary-foreground flex items-center gap-2">
              <ZoomIn className="w-4 h-4" />
              {Math.round(zoom * 100)}%
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Zoom Control */}
        <div className="space-y-3 p-4 rounded-xl bg-gradient-to-br from-card/30 to-primary/5 border border-primary/10">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-primary flex items-center gap-2">
              <ZoomIn className="w-4 h-4" />
              Zoom Level
            </label>
            <span className="text-xs font-mono bg-primary/10 px-2 py-1 rounded-md text-primary">
              {Math.round(zoom * 100)}%
            </span>
          </div>
          <Slider
            value={[zoom]}
            onValueChange={(value) => setZoom(value[0])}
            min={0.5}
            max={3}
            step={0.1}
            className="cursor-pointer"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>50%</span>
            <span>300%</span>
          </div>
        </div>
        
        {/* Heatmap Opacity Control */}
        {heatmapImage && (
          <div className="space-y-3 p-4 rounded-xl bg-gradient-to-br from-card/30 to-secondary/5 border border-secondary/10">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-secondary flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Heatmap Opacity
              </label>
              <span className="text-xs font-mono bg-secondary/10 px-2 py-1 rounded-md text-secondary">
                {Math.round(heatmapOpacity[0] * 100)}%
              </span>
            </div>
            <Slider
              value={heatmapOpacity}
              onValueChange={setHeatmapOpacity}
              min={0}
              max={1}
              step={0.1}
              className="cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0%</span>
              <span>100%</span>
            </div>
          </div>
        )}
      </div>

      {/* Areas of Concern - Enhanced */}
      {detectedRegions.length > 0 && (
        <div className="relative overflow-hidden rounded-xl border border-destructive/30 bg-gradient-to-r from-destructive/10 via-destructive/5 to-transparent p-5">
          {/* Animated glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-destructive/20 to-transparent animate-pulse pointer-events-none" />
          
          <div className="relative flex items-center gap-4">
            <div className="flex-shrink-0">
              <div className="relative">
                <div className="w-5 h-5 rounded-full bg-destructive/80 shadow-lg shadow-destructive/50" />
                <div className="absolute inset-0 w-5 h-5 rounded-full bg-destructive/80 animate-ping" />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground mb-1">
                Affected Regions Detected
              </p>
              <p className="text-xs text-muted-foreground">
                Red highlighted areas indicate regions requiring medical attention
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};