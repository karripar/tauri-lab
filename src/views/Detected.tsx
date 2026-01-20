import { useStore } from "@/stores/DBStore";
import { useEffect } from "react";
import { useLocation } from "react-router";

const Detected = () => {
  const { addFaces } = useStore();
  const { state } = useLocation();

  useEffect(() => {
    try {
    addFaces(state);
    } catch (error) {
      console.error("Error adding faces:", error);
    }
  }), [];


  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-100 text-slate-900 p-6 space-y-10">
        <h1 className="text-4xl font-bold tracking-tight bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
          Detected Faces
        </h1>
      </div>
    </>
  );
};

export default Detected;
