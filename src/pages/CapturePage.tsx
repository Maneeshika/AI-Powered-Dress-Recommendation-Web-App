import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { useAnalysis } from '@/contexts/AnalysisContext';
import { analyzeSkinTone, loadImage } from '@/utils/skinToneAnalysis';
import { Camera, Upload, X, Loader2, RefreshCw, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function CapturePage() {
  const navigate = useNavigate();
  const { setCapturedImage, setAnalysisResult } = useAnalysis();
  
  const [mode, setMode] = useState<'select' | 'camera' | 'preview'>('select');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startCamera = useCallback(async () => {
    try {
      setCameraError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setMode('camera');
      }
    } catch (error) {
      console.error('Camera error:', error);
      setCameraError('Unable to access camera. Please check permissions or try uploading an image.');
      toast.error('Camera access denied. Try uploading an image instead.');
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  const capturePhoto = useCallback(() => {
    if (!videoRef.current) return;

    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0);
      const imageData = canvas.toDataURL('image/jpeg', 0.9);
      setImagePreview(imageData);
      stopCamera();
      setMode('preview');
    }
  }, [stopCamera]);

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast.error('Please select an image file');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImagePreview(result);
        setMode('preview');
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const retakePhoto = useCallback(() => {
    setImagePreview(null);
    setMode('select');
  }, []);

  const analyzeImage = useCallback(async () => {
    if (!imagePreview) return;

    setIsAnalyzing(true);
    try {
      const img = await loadImage(imagePreview);
      const result = await analyzeSkinTone(img);
      
      setCapturedImage(imagePreview);
      setAnalysisResult(result);
      
      toast.success('Analysis complete!');
      navigate('/suggestions');
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('Failed to analyze image. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  }, [imagePreview, navigate, setCapturedImage, setAnalysisResult]);

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      
      <main className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-8">
            <h1 className="font-display text-4xl font-bold text-foreground mb-3">
              Capture Your Photo
            </h1>
            <p className="text-muted-foreground">
              Take a selfie or upload an image for skin tone analysis
            </p>
          </div>

          <div className="glass-card p-6 md:p-8">
            {mode === 'select' && (
              <div className="space-y-6 animate-fade-in">
                {cameraError && (
                  <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive">
                    <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{cameraError}</p>
                  </div>
                )}

                <div className="grid gap-4 md:grid-cols-2">
                  <button
                    onClick={startCamera}
                    className="group p-8 rounded-2xl border-2 border-dashed border-border hover:border-primary transition-colors duration-300"
                  >
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-mint flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Camera className="w-8 h-8 text-accent-foreground" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-foreground">
                          Take a Photo
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          Use your camera
                        </p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="group p-8 rounded-2xl border-2 border-dashed border-border hover:border-primary transition-colors duration-300"
                  >
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-button flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Upload className="w-8 h-8 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-foreground">
                          Upload Image
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          From your device
                        </p>
                      </div>
                    </div>
                  </button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                <div className="text-center pt-4 border-t border-border/50">
                  <p className="text-sm text-muted-foreground">
                    For best results, ensure good lighting and face the camera directly
                  </p>
                </div>
              </div>
            )}

            {mode === 'camera' && (
              <div className="space-y-6 animate-fade-in">
                <div className="relative aspect-[4/3] bg-foreground/5 rounded-2xl overflow-hidden">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Guide overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-48 h-64 border-2 border-dashed border-card/50 rounded-full" />
                  </div>
                </div>

                <div className="flex gap-4 justify-center">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => {
                      stopCamera();
                      setMode('select');
                    }}
                  >
                    <X className="w-5 h-5" />
                    Cancel
                  </Button>
                  <Button variant="hero" size="lg" onClick={capturePhoto}>
                    <Camera className="w-5 h-5" />
                    Capture
                  </Button>
                </div>
              </div>
            )}

            {mode === 'preview' && imagePreview && (
              <div className="space-y-6 animate-fade-in">
                <div className="relative aspect-[4/3] bg-foreground/5 rounded-2xl overflow-hidden">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex gap-4 justify-center">
                  <Button variant="outline" size="lg" onClick={retakePhoto} disabled={isAnalyzing}>
                    <RefreshCw className="w-5 h-5" />
                    Retake
                  </Button>
                  <Button
                    variant="hero"
                    size="lg"
                    onClick={analyzeImage}
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        Analyze Skin Tone
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
