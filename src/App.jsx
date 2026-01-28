import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import GiftBox from "./components/GiftBox";
import ControlsPanel from "./components/ControlsPanel";
import {
  Settings,
  X,
  Play,
  Pause,
  MousePointer,
  Maximize2,
  Move,
  Box,
  Ribbon,
  RotateCw,
  ChevronLeft,
  Gift,
} from "lucide-react";

function App() {
  const [customization, setCustomization] = useState({
    // Box Properties
    boxColor: "#3498db",
    boxSize: 1.0,
    boxShape: 0,
    boxTexture: "none",

    // Ribbon Properties
    ribbonColor: "#e74c3c",
    ribbonSize: 1.0,
    ribbonPattern: "solid",

    // Effects
    shine: 0.5,
    metallic: 0,

    // Animation
    rotationSpeed: 0.5,
    isRotating: true,
    floatAnimation: true,

    // Lighting
    ambientLight: 0.5,
    shadows: true,
  });

  const [isMobile, setIsMobile] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Check for mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const updateCustomization = (key, value) => {
    setCustomization((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetToDefaults = () => {
    setCustomization({
      boxColor: "#3498db",
      boxSize: 1.0,
      boxShape: 0,
      boxTexture: "none",
      ribbonColor: "#e74c3c",
      ribbonSize: 1.0,
      ribbonPattern: "solid",
      shine: 0.5,
      metallic: 0,
      rotationSpeed: 0.5,
      isRotating: true,
      floatAnimation: true,
      ambientLight: 0.5,
      shadows: true,
    });
  };

  const exportDesign = () => {
    const designData = {
      ...customization,
      exportedAt: new Date().toISOString(),
    };

    const dataStr = JSON.stringify(designData, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);

    const exportFileDefaultName = `giftbox-design-${Date.now()}.json`;

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();

    alert("Design exported successfully!");
  };

  return (
    <div className="w-screen h-screen flex flex-col lg:flex-row bg-gray-50 text-gray-900 overflow-hidden">
      {/* Mobile Menu Toggle */}
      {isMobile && (
        <button
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          className="fixed top-4 left-4 z-50 bg-gray-900 hover:bg-gray-800 text-white p-3 rounded-lg shadow-lg flex items-center space-x-2"
        >
          {showMobileMenu ? <X size={20} /> : <Settings size={20} />}
          <span className="font-medium">
            {showMobileMenu ? "Close" : "Controls"}
          </span>
        </button>
      )}

      {/* Controls Panel */}
      <div
        className={`
          ${
            isMobile
              ? `fixed inset-0 z-40 transform transition-transform duration-300 ${
                  showMobileMenu ? "translate-x-0" : "-translate-x-full"
                }`
              : "lg:w-1/3 w-full"
          } 
          p-4 md:p-6 overflow-y-auto bg-white lg:bg-gray-50
        `}
      >
        <div className="mb-6 md:mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Gift className="text-gray-700" size={28} />
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Gift Box Customizer
            </h1>
          </div>
          <p className="text-gray-600 text-sm md:text-base">
            Create and customize your 3D gift box with the controls below
          </p>
        </div>

        <ControlsPanel
          customization={customization}
          updateCustomization={updateCustomization}
          resetToDefaults={resetToDefaults}
          exportDesign={exportDesign}
          isMobile={isMobile}
          onCloseMobileMenu={() => setShowMobileMenu(false)}
        />
      </div>

      {/* 3D Viewer */}
      <div
        className={`
        ${isMobile ? "w-full" : "lg:w-2/3 w-full"} 
        relative flex-1 min-h-[60vh] lg:min-h-auto
      `}
      >
        <Canvas
          shadows={customization.shadows}
          camera={{
            position: isMobile ? [7, 7, 7] : [5, 5, 5],
            fov: isMobile ? 60 : 50,
          }}
          className="bg-gray-900"
        >
          {/* Dynamic Lighting */}
          <ambientLight intensity={customization.ambientLight} />
          <directionalLight
            position={[5, 5, 5]}
            intensity={1}
            castShadow={customization.shadows}
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-far={50}
            shadow-camera-left={-10}
            shadow-camera-right={10}
            shadow-camera-top={10}
            shadow-camera-bottom={-10}
          />
          <pointLight position={[-5, 5, -5]} intensity={0.3} color="#ffaa00" />
          <pointLight position={[5, 3, 5]} intensity={0.2} color="#00aaff" />

          {/* Gift Box */}
          <GiftBox customization={customization} />

          {/* Controls */}
          <OrbitControls
            enablePan={!isMobile}
            enableZoom={true}
            enableRotate={true}
            maxDistance={isMobile ? 20 : 15}
            minDistance={isMobile ? 5 : 3}
            autoRotate={false}
          />

          {/* Environment */}
          <Environment preset="city" />

          {/* Simple Grid Helper */}
          <gridHelper args={[20, 20]} position={[0, -1.5, 0]} />
        </Canvas>

        {/* View Controls Overlay - Responsive */}
        <div
          className={`
          absolute ${isMobile ? "bottom-2 left-2 right-2" : "bottom-4 left-4"} 
          bg-white/95 p-3 md:p-4 rounded-lg border border-gray-200 shadow-lg
          ${isMobile ? "text-xs" : ""}
        `}
        >
          <div
            className={`flex ${
              isMobile
                ? "flex-wrap gap-3"
                : "items-center space-x-4 md:space-x-6"
            }`}
          >
            <div className="flex items-center flex-1 min-w-[120px]">
              <div className="w-8 h-8 mr-2 md:w-10 md:h-10 md:mr-3 bg-gray-100 rounded-lg flex items-center justify-center">
                <MousePointer
                  size={isMobile ? 16 : 20}
                  className="text-gray-700"
                />
              </div>
              <div>
                <p
                  className={`${
                    isMobile ? "text-xs" : "text-sm"
                  } font-medium text-gray-900`}
                >
                  Rotate
                </p>
                <p className="text-gray-500 text-xs">Drag to rotate</p>
              </div>
            </div>
            <div className="flex items-center flex-1 min-w-[120px]">
              <div className="w-8 h-8 mr-2 md:w-10 md:h-10 md:mr-3 bg-gray-100 rounded-lg flex items-center justify-center">
                <Maximize2
                  size={isMobile ? 16 : 20}
                  className="text-gray-700"
                />
              </div>
              <div>
                <p
                  className={`${
                    isMobile ? "text-xs" : "text-sm"
                  } font-medium text-gray-900`}
                >
                  Zoom
                </p>
                <p className="text-gray-500 text-xs">Scroll to zoom</p>
              </div>
            </div>
            {!isMobile && (
              <div className="flex items-center flex-1 min-w-[120px]">
                <div className="w-10 h-10 mr-3 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Move size={20} className="text-gray-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Pan</p>
                  <p className="text-gray-500 text-xs">Right-click + drag</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions - Responsive */}
        <div
          className={`absolute ${
            isMobile ? "top-2 right-2" : "top-4 right-4"
          } flex space-x-2 md:space-x-3`}
        >
          {!isMobile && (
            <div className="bg-white/95 px-3 md:px-4 py-2 rounded-lg border border-gray-200 shadow-lg flex items-center gap-2">
              <RotateCw size={16} className="text-gray-600" />
              <span className="text-sm text-gray-700">Rotation: </span>
              <span className="font-semibold text-gray-900">
                {customization.isRotating ? "ON" : "OFF"}
              </span>
            </div>
          )}
          <button
            onClick={() =>
              updateCustomization("isRotating", !customization.isRotating)
            }
            className={`bg-gray-900 hover:bg-gray-800 text-white ${
              isMobile ? "p-2" : "px-4 py-2"
            } rounded-lg transition-colors flex items-center space-x-1 md:space-x-2`}
          >
            {customization.isRotating ? (
              <Pause size={isMobile ? 16 : 20} />
            ) : (
              <Play size={isMobile ? 16 : 20} />
            )}
            {!isMobile && (
              <span>{customization.isRotating ? "Pause" : "Play"}</span>
            )}
          </button>
        </div>

        {/* Box Stats - Responsive */}
        <div
          className={`
          absolute ${isMobile ? "top-2 left-2" : "top-4 left-4"} 
          bg-white/95 p-2 md:p-3 rounded-lg border border-gray-200 shadow-lg
        `}
        >
          <div className={isMobile ? "text-xs" : "text-sm"}>
            <div className="flex items-center space-x-1 md:space-x-2 mb-1">
              <div className="w-2 h-2 md:w-3 md:h-3 rounded-full flex items-center justify-center">
                <Box size={isMobile ? 10 : 12} className="text-gray-700" />
              </div>
              <span className="text-gray-600">Box:</span>
              <span className="font-semibold text-gray-900">
                {customization.boxSize.toFixed(1)}x
              </span>
            </div>
            <div className="flex items-center space-x-1 md:space-x-2">
              <div className="w-2 h-2 md:w-3 md:h-3 rounded-full flex items-center justify-center">
                <Ribbon size={isMobile ? 10 : 12} className="text-gray-700" />
              </div>
              <span className="text-gray-600">Ribbon:</span>
              <span className="font-semibold text-gray-900">
                {customization.ribbonSize.toFixed(1)}x
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
