import Camera from "@/components/Camera";
import UseGestureRecognition from "@/hooks/GestureHooks";
import { ThumbsUpIcon } from "lucide-react";
import { useRef } from "react";

const DetectGesture = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const {gesture} = UseGestureRecognition(videoRef as React.RefObject<HTMLVideoElement>);

  console.log("Detected gesture:", gesture);
  return (
    <>
      <section className="w-full p-10 text-center text-xl leading-10">
        <Camera ref={videoRef} width={800} height={480} />
      </section>
      <section className="w-full p-10 text-center text-xl leading-10">
        <div className="text-3xl text-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <p>
            Detected gesture: {gesture} &nbsp; <br />
            faceName: 'jotain' &nbsp; <ThumbsUpIcon className="inline" />
          </p>
        </div>
      </section>
    </>
  );
};

export default DetectGesture;
