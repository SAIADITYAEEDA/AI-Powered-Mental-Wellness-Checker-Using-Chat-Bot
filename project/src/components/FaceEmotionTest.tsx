import React, { useState, useRef, useEffect } from 'react';
import * as faceapi from 'face-api.js';

const FaceEmotionTest: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null);
  const [modelStatus, setModelStatus] = useState<string>('Not loaded');

  useEffect(() => {
    const loadModels = async () => {
      try {
        setIsLoading(true);
        setError(null);
        setModelStatus('Loading models...');

        console.log('Starting to load face-api.js models...');

        // Load the models
        await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
        console.log('TinyFaceDetector loaded');
        setModelStatus('TinyFaceDetector loaded');

        await faceapi.nets.faceExpressionNet.loadFromUri('/models');
        console.log('FaceExpressionNet loaded');
        setModelStatus('All models loaded successfully');

        setIsLoading(false);
      } catch (err) {
        console.error('Error loading models:', err);
        setError(`Failed to load models: ${err instanceof Error ? err.message : 'Unknown error'}`);
        setModelStatus('Failed to load models');
        setIsLoading(false);
      }
    };

    loadModels();
  }, []);

  const startDetection = async () => {
    try {
      setError(null);

      // Get video stream
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: 320,
          height: 240,
          facingMode: 'user'
        }
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          console.log('Video ready, starting detection...');
          setIsDetecting(true);

          // Start detection loop
          const detectLoop = async () => {
            if (videoRef.current && videoRef.current.readyState === 4) {
              try {
                const detection = await faceapi.detectSingleFace(
                  videoRef.current!,
                  new faceapi.TinyFaceDetectorOptions()
                ).withFaceExpressions();

                if (detection && detection.expressions) {
                  const emotions = Object.entries(detection.expressions)
                    .sort((a, b) => b[1] - a[1]);

                  console.log('Detected emotions:', emotions);
                  setDetectedEmotion(emotions[0][0]);
                } else {
                  setDetectedEmotion('No face detected');
                }
              } catch (detectionError) {
                console.error('Detection error:', detectionError);
                setDetectedEmotion('Detection error');
              }
            }

            if (isDetecting) {
              setTimeout(detectLoop, 1000);
            }
          };

          detectLoop();
        };
      }
    } catch (err) {
      console.error('Error starting detection:', err);
      setError(`Cannot access camera: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  };

  const stopDetection = () => {
    setIsDetecting(false);
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setDetectedEmotion(null);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-md mx-auto">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Face Emotion Test</h2>

      <div className="space-y-4">
        <div className="text-sm">
          <p><strong>Model Status:</strong> {modelStatus}</p>
          {error && <p className="text-red-600"><strong>Error:</strong> {error}</p>}
        </div>

        {isLoading && (
          <div className="text-center py-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading face detection models...</p>
          </div>
        )}

        {!isLoading && !error && (
          <>
            <video
              ref={videoRef}
              autoPlay
              muted
              width={320}
              height={240}
              className="border rounded-lg mx-auto"
              style={{ display: isDetecting ? 'block' : 'none' }}
            />

            <div className="flex gap-2 justify-center">
              {!isDetecting ? (
                <button
                  onClick={startDetection}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Start Detection
                </button>
              ) : (
                <button
                  onClick={stopDetection}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  Stop Detection
                </button>
              )}
            </div>

            {detectedEmotion && (
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="font-medium">Detected Emotion:</p>
                <p className="text-lg font-bold text-blue-600 capitalize">
                  {detectedEmotion}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default FaceEmotionTest; 