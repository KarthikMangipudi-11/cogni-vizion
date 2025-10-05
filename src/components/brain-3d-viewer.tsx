import React, { useRef, useEffect, useState } from 'react';
import { RotateCcw, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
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
  const heatmapCanvasRef = useRef<HTMLCanvasElement>(null);
  const mriCanvasRef = useRef<HTMLCanvasElement>(null);
  
  const [zoom, setZoom] = useState(100);
  const [heatmapOpacity, setHeatmapOpacity] = useState(70);
  const [isPanning, setIsPanning] = useState(false);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [startPan, setStartPan] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const heatmapCanvas = heatmapCanvasRef.current;
    const mriCanvas = mriCanvasRef.current;
    if (!heatmapCanvas || !mriCanvas) return;

    const heatmapCtx = heatmapCanvas.getContext('2d');
    const mriCtx = mriCanvas.getContext('2d');
    if (!heatmapCtx || !mriCtx) return;

    if (heatmapImage) {
      const heatmapImg = new Image();
      heatmapImg.crossOrigin = 'anonymous';
      heatmapImg.src = heatmapImage;
      heatmapImg.onload = () => {
        renderHeatmap(heatmapCtx, heatmapCanvas, heatmapImg);
      };
    }

    const mriImg = new Image();
    mriImg.crossOrigin = 'anonymous';
    mriImg.src = originalImage;
    mriImg.onload = () => {
      renderMRI(mriCtx, mriCanvas, mriImg);
    };
  }, [originalImage, heatmapImage, zoom, panOffset, heatmapOpacity, detectedRegions]);

  const renderHeatmap = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, img: HTMLImageElement) => {
    const scale = zoom / 100;
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);
    ctx.save();

    ctx.translate(width / 2, height / 2);
    ctx.scale(scale, scale);
    ctx.translate(-width / 2 + panOffset.x, -height / 2 + panOffset.y);

    ctx.globalAlpha = heatmapOpacity / 100;
    ctx.drawImage(img, 0, 0, width, height);
    
    ctx.restore();
  };

  const renderMRI = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, img: HTMLImageElement) => {
    const scale = zoom / 100;
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);
    ctx.save();

    ctx.translate(width / 2, height / 2);
    ctx.scale(scale, scale);
    ctx.translate(-width / 2 + panOffset.x, -height / 2 + panOffset.y);

    ctx.drawImage(img, 0, 0, width, height);

    detectedRegions.forEach((region) => {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 10;
      ctx.strokeRect(region.x, region.y, region.width, region.height);
      
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.3)';
      ctx.lineWidth = 6;
      ctx.strokeRect(region.x, region.y, region.width, region.height);
    });

    ctx.restore();
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.shiftKey) {
      setIsPanning(true);
      setStartPan({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setPanOffset({
        x: e.clientX - startPan.x,
        y: e.clientY - startPan.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -10 : 10;
    setZoom((prev) => Math.max(50, Math.min(300, prev + delta)));
  };

  const handleReset = () => {
    setZoom(100);
    setPanOffset({ x: 0, y: 0 });
    setHeatmapOpacity(70);
  };

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Brain MRI Analysis
        </h2>
        <p className="text-muted-foreground text-sm">
          Interactive visualization with Alzheimer's detection highlights
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Heatmap View */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-lg font-semibold text-primary">Heat Map Analysis</h3>
          </div>
          <div className="relative rounded-2xl overflow-hidden border border-primary/20 bg-gradient-to-br from-background/80 to-primary/5 backdrop-blur-sm">
            <canvas
              ref={heatmapCanvasRef}
              width={500}
              height={500}
              className="w-full h-auto cursor-move"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onWheel={handleWheel}
            />
          </div>
          
          <div className="px-4 py-3 rounded-xl bg-gradient-to-br from-background/60 to-card/40 border border-card-border backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Heat Map Intensity</span>
              <span className="text-sm font-bold text-primary">{heatmapOpacity}%</span>
            </div>
            <Slider
              value={[heatmapOpacity]}
              onValueChange={(values) => setHeatmapOpacity(values[0])}
              min={0}
              max={100}
              step={5}
              className="w-full"
            />
          </div>
        </div>

        {/* MRI with Detection Boxes */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-lg font-semibold text-destructive">Affected Regions</h3>
            <span className="text-xs text-muted-foreground">{detectedRegions.length} areas detected</span>
          </div>
          <div className="relative rounded-2xl overflow-hidden border border-destructive/30 bg-gradient-to-br from-background/80 to-destructive/5 backdrop-blur-sm">
            <canvas
              ref={mriCanvasRef}
              width={500}
              height={500}
              className="w-full h-auto cursor-move"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onWheel={handleWheel}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 px-6 py-4 rounded-2xl bg-gradient-to-br from-card/60 to-primary/5 border border-card-border backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setZoom((prev) => Math.max(50, prev - 10))}
            className="h-9 w-9"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <div className="px-4 py-1.5 rounded-lg bg-primary/10 border border-primary/20 min-w-[80px] text-center">
            <span className="text-sm font-bold text-primary">{zoom}%</span>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setZoom((prev) => Math.min(300, prev + 10))}
            className="h-9 w-9"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>

        <div className="h-8 w-px bg-border" />

        <Button
          variant="outline"
          size="sm"
          onClick={handleReset}
          className="gap-2"
        >
          <RotateCcw className="h-4 w-4" />
          Reset View
        </Button>

        <div className="h-8 w-px bg-border" />

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Maximize2 className="h-3.5 w-3.5 text-primary" />
            <span>Shift+Drag: Pan</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ZoomIn className="h-3.5 w-3.5 text-secondary" />
            <span>Scroll: Zoom</span>
          </div>
        </div>
      </div>
    </div>
  );
};