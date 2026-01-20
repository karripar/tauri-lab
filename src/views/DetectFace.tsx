import Camera from "@/components/Camera";
import { useFaceDetection } from "@/hooks/FaceHooks";
import { useStore } from "@/stores/DBStore";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";

const DetectFace = () => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const { detectionResult, getDescriptors, matchFace } = useFaceDetection();
  const { faces, addFaces } = useStore();

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    const detectFace = async () => {
      try {
        const labeledFace = await getDescriptors(
          videoRef as React.RefObject<HTMLVideoElement>
        ); // Start detecting faces

        if (labeledFace) {
          if (faces.length === 0) {
            navigate("/detected", { state: [labeledFace.toJSON()] });
            return;
          }
        }

        // is face already in the database?
        if (labeledFace?.descriptors[0]) {
          const match = await matchFace(labeledFace.descriptors[0], faces);
          console.log("match", match);

          const threshold = 0.4; // Define a threshold for recognition

          if (match && match.distance > threshold) {
            // New face detected
            navigate("/detected", { state: [labeledFace.toJSON()] });
            return;
          }
        }

        timer = setTimeout(detectFace, 100); // Schedule the next detectionResult
      } catch (error) {}
    };

    // Initialize the video feed and start detectionResult
    const startDetectionResult = async () => {
      try {
        if (videoRef.current) {
          // Wait for the video element to be ready
          await new Promise<void>((resolve) => {
            if (videoRef.current!.readyState >= 2) {
              console.log("first");
              resolve();
            } else {
              videoRef.current!.oncanplay = () => {
                console.log("secoind");
                resolve();
              };
            }
          });
          detectFace(); // Start the detectionResult loop
        }
      } catch (error) {
        console.error("Error initializing video feed:", error);
      }
    };

    startDetectionResult();

    // Cleanup on unmount
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  console.log("descriptors", detectionResult);

  return (
    <div>
      <Camera ref={videoRef} width={800} height={480} />
      {detectionResult && (
        <div
          style={{
            position: "absolute",
            top: detectionResult.detection.box.y,
            left: detectionResult.detection.box.x,
            width: detectionResult.detection.box.width,
            height: detectionResult.detection.box.height,
            border: "2px solid red",
            pointerEvents: "none",
          }}
        ></div>
      )}
    </div>
  );
};

export default DetectFace;
