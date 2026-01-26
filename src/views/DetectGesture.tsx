import Camera from "@/components/Camera";
import UseGestureRecognition from "@/hooks/GestureHooks";
import { ThumbsDownIcon, ThumbsUpIcon } from "lucide-react";
import { useRef } from "react";
import { useParams } from "react-router";

const DetectGesture = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { gesture, savedGesture } = UseGestureRecognition(videoRef);
  const { label } = useParams();

  console.log("detected gesture:", gesture);

  return (
    <>
      <section className="w-full">
        <Camera ref={videoRef} width={800} height={480} />
      </section>
      <section className="w-full">
        <div className="absolute top-24 left-0 p-4 bg-stone-900">
          <p>
            faceName: {label} &nbsp;
            {savedGesture === "Thumb_Up" && <ThumbsUpIcon className="inline" />}
            {savedGesture === "Thumb_Down" && (
              <ThumbsDownIcon className="inline" />
            )}
          </p>
          <span>
            {savedGesture ? (
              <p>Point up to save</p>
            ) : (
              <p>Thumb up or down to vote</p>
            )}
          </span>
        </div>
      </section>
    </>
  );
};

export default DetectGesture;
