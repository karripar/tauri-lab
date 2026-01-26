import { useEffect, useRef, useState } from "react";
import { FilesetResolver, GestureRecognizer } from "@mediapipe/tasks-vision";

const UseGestureRecognition = (
  videoRef: React.RefObject<HTMLVideoElement | null>
) => {
  const [gesture, setGesture] = useState<string>("");
  const [savedGesture, setSavedGesture] = useState<string>("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null); // Timer for frame processing

  useEffect(() => {
    let gestureRecognizer: GestureRecognizer | null = null;

    // Initialize the GestureRecognizer
    const initializeGestureRecognizer = async () => {
      try {
        const filesetResolver = await FilesetResolver.forVisionTasks("/wasm");
        gestureRecognizer = await GestureRecognizer.createFromOptions(
          filesetResolver,
          {
            baseOptions: {
              modelAssetPath: "/models/gesture_recognizer.task",
              delegate: "GPU",
            },
            runningMode: "VIDEO",
            numHands: 1,
          }
        );
      } catch (error) {
        console.error("Error initializing GestureRecognizer:", error);
      }
    };

    // Process video frames for gesture detection
    const processVideoFrames = async () => {
      try {
        if (videoRef && videoRef.current && gestureRecognizer) {
          const nowInMs = Date.now();
          const results = gestureRecognizer.recognizeForVideo(
            videoRef.current,
            nowInMs
          );

          results.gestures.forEach((gestureResult) => {
            gestureResult.forEach((gesture) => {
                const currentGesture = gesture.categoryName;
                if (currentGesture !== 'None') {
                    if (['Thumb_Up', 'Thumb_Down'].includes(currentGesture)) {
                        setGesture(currentGesture);
                        setSavedGesture(currentGesture);
                    } else {
                        setGesture(currentGesture);
                    }
                } else {
                    setGesture(currentGesture);
                }
            });
          });

        }
      } catch (error) {
        console.error("Error processing video frames:", error);
      } finally {
        // Schedule the next frame processing
        if (timer.current) {
          clearTimeout(timer.current);
        }
        timer.current = setTimeout(processVideoFrames, 100); // Process every 100ms
      }
    };

    // Main initialization function
    const main = async () => {
      try {
        if (!videoRef || !videoRef.current) return;

        // Wait for the video element to be ready
        await new Promise<void>((resolve) => {
          if (videoRef && videoRef.current) {
            if (videoRef.current.readyState >= 2) resolve();
            else videoRef.current.oncanplay = () => resolve();
          }
        });

        await initializeGestureRecognizer();
        timer.current = setTimeout(processVideoFrames, 100); // Start processing frames
      } catch (error) {
        console.error("Error in main initialization:", error);
      }
    };

    main();

    // Cleanup on unmount
    return () => {
      if (gestureRecognizer) {
        gestureRecognizer.close();
        gestureRecognizer = null;
      }
      if (timer.current) {
        clearTimeout(timer.current);
      }
    };
  }, []);

  return { gesture, savedGesture};
};

export default UseGestureRecognition;
