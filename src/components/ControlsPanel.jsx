import { useState, useEffect } from "react";
import {
  Palette,
  Box,
  Gift,
  Settings,
  RotateCw,
  Download,
  Camera,
  Link2,
  X,
  RefreshCw,
  Sparkles,
  Zap,
  Sun,
  Moon,
  Ribbon,
  Lightbulb,
  ChevronLeft,
  Square,
  Circle,
  Type,
  Sliders,
  CloudSun,
  ZapOff,
} from "lucide-react";

const colorOptions = [
  { name: "Sky Blue", value: "#3498db", category: "box" },
  { name: "Ruby Red", value: "#e74c3c", category: "ribbon" },
  { name: "Emerald", value: "#2ecc71", category: "box" },
  { name: "Purple", value: "#9b59b6", category: "box" },
  { name: "Sun Gold", value: "#f1c40f", category: "box" },
  { name: "Blush Pink", value: "#e84393", category: "ribbon" },
  { name: "Orange", value: "#e67e22", category: "box" },
  { name: "Turquoise", value: "#1abc9c", category: "box" },
  { name: "Midnight", value: "#2c3e50", category: "box" },
  { name: "Cloud White", value: "#ecf0f1", category: "box" },
  { name: "Hot Pink", value: "#ff0066", category: "ribbon" },
  { name: "Lime Green", value: "#00ff00", category: "ribbon" },
];

const textureOptions = [
  { name: "Smooth", value: "none", icon: Square },
  { name: "Wood", value: "wood", icon: Type },
  { name: "Metal", value: "metal", icon: Box },
  { name: "Glossy", value: "glossy", icon: Sparkles },
  { name: "Matte", value: "matte", icon: Circle },
];

export default function ControlsPanel({
  customization,
  updateCustomization,
  resetToDefaults,
  exportDesign,
  isMobile,
  onCloseMobileMenu,
}) {
  const [activeTab, setActiveTab] = useState("box");
  const [showColorPicker, setShowColorPicker] = useState(null);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsSmallScreen(window.innerWidth < 640);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Quick presets
  const applyPreset = (presetName) => {
    const presets = {
      classic: {
        boxColor: "#3498db",
        ribbonColor: "#e74c3c",
        ribbonSize: 1.2,
        boxSize: 1.0,
        boxShape: 0,
        boxTexture: "none",
      },
      "birthday-gift": {
        boxColor: "#2ecc71",
        ribbonColor: "#e84393",
        ribbonSize: 1.2,
        boxSize: 1.0,
        boxShape: 0,
        boxTexture: "glossy",
      },
      "valentine-gift": {
        boxColor: "#9b59b6",
        ribbonColor: "#f1c40f",
        ribbonSize: 1.2,
        boxSize: 1.0,
        boxShape: 0,
        boxTexture: "matte",
      },
      christmas: {
        boxColor: "#2c3e50",
        ribbonColor: "#e74c3c",
        ribbonSize: 1.2,
        boxSize: 1.0,
        boxShape: 0,
        boxTexture: "wood",
      },
      elegant: {
        boxColor: "#ecf0f1",
        ribbonColor: "#3498db",
        ribbonSize: 1.2,
        boxSize: 1.0,
        boxShape: 0,
        boxTexture: "glossy",
      },
    };

    if (presets[presetName]) {
      Object.entries(presets[presetName]).forEach(([key, value]) => {
        updateCustomization(key, value);
      });
    }
  };

  const handleColorChange = (type, color) => {
    updateCustomization(type === "box" ? "boxColor" : "ribbonColor", color);
    if (isMobile && onCloseMobileMenu) {
      onCloseMobileMenu();
    }
  };

  // Responsive grid columns
  const getGridCols = (type) => {
    if (type === "colors") {
      return isSmallScreen ? "grid-cols-4" : "grid-cols-6";
    }
    if (type === "textures") {
      return isSmallScreen ? "grid-cols-3" : "grid-cols-5";
    }
    return "";
  };

  return (
    <div className="space-y-4">
      {isMobile && (
        <button
          onClick={onCloseMobileMenu}
          className="w-full py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg mb-4 transition-colors flex items-center justify-center gap-2"
        >
          <ChevronLeft size={18} />
          Back to 3D View
        </button>
      )}

      {/* Quick Presets */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Zap size={18} className="text-gray-700" />
          <h3 className="text-sm font-medium text-gray-900">Quick Presets</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {[
            "classic",
            "birthday-gift",
            "valentine-gift",
            "christmas",
            "elegant",
          ].map((preset) => (
            <button
              key={preset}
              onClick={() => applyPreset(preset)}
              className="h-8 bg-gray-100 hover:bg-gray-200 rounded text-sm text-gray-700 transition-colors capitalize flex items-center justify-center gap-1"
            >
              <Gift size={14} />
              {preset.replace("-", " ")}
            </button>
          ))}
          <button
            onClick={resetToDefaults}
            className="h-8 bg-gray-800 hover:bg-gray-900 text-white rounded text-sm transition-colors col-span-2 md:col-span-3 flex items-center justify-center gap-2"
          >
            <RefreshCw size={14} />
            Reset All Settings
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border border-gray-200 rounded-lg p-1">
        <div className="flex space-x-1">
          {[
            { id: "box", label: "Box", icon: Box },
            { id: "ribbon", label: "Ribbon", icon: Ribbon },
            { id: "effects", label: "Effects", icon: Sliders },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2 rounded text-sm capitalize transition-colors flex items-center justify-center gap-2 ${
                  activeTab === tab.id
                    ? "bg-gray-900 text-white"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Box Tab Content */}
      {activeTab === "box" && (
        <div className="space-y-4">
          {/* Box Color */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                <Palette size={18} className="text-gray-700" />
                <h3 className="text-sm font-medium text-gray-900">Box Color</h3>
              </div>
              <button
                onClick={() =>
                  setShowColorPicker(showColorPicker === "box" ? null : "box")
                }
                className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded transition-colors flex items-center gap-1"
              >
                <Box size={12} />
                {showColorPicker === "box" ? "Hide" : "Custom"}
              </button>
            </div>

            {showColorPicker === "box" && (
              <div className="mb-3 p-3 bg-gray-50 rounded">
                <div className="flex items-center space-x-3 mb-3">
                  <input
                    type="color"
                    value={customization.boxColor}
                    onChange={(e) => handleColorChange("box", e.target.value)}
                    className="w-full h-8 cursor-pointer rounded border border-gray-300"
                  />
                  <div className="text-sm">
                    <div className="font-mono">{customization.boxColor}</div>
                    <div className="text-gray-500 text-xs">HEX</div>
                  </div>
                </div>
              </div>
            )}

            <div className={`grid ${getGridCols("colors")} gap-2`}>
              {colorOptions
                .filter((c) => c.category === "box")
                .map((color) => (
                  <button
                    key={color.value}
                    className={`h-8 rounded transition-all duration-200 ${
                      customization.boxColor === color.value
                        ? "ring-2 ring-gray-900 ring-offset-1 scale-105"
                        : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.value }}
                    onClick={() => handleColorChange("box", color.value)}
                    title={color.name}
                  />
                ))}
            </div>
          </div>

          {/* Box Texture */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Type size={18} className="text-gray-700" />
              <h3 className="text-sm font-medium text-gray-900">Box Texture</h3>
            </div>
            <div className={`grid ${getGridCols("textures")} gap-2`}>
              {textureOptions.map((texture) => {
                const Icon = texture.icon;
                return (
                  <button
                    key={texture.value}
                    className={`h-12 rounded transition-colors flex flex-col items-center justify-center p-1 text-sm ${
                      customization.boxTexture === texture.value
                        ? "bg-gray-900 text-white"
                        : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                    }`}
                    onClick={() =>
                      updateCustomization("boxTexture", texture.value)
                    }
                  >
                    <Icon size={18} className="mb-1" />
                    {texture.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Ribbon Tab Content */}
      {activeTab === "ribbon" && (
        <div className="space-y-4">
          {/* Ribbon Color */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                <Palette size={18} className="text-gray-700" />
                <h3 className="text-sm font-medium text-gray-900">
                  Ribbon Color
                </h3>
              </div>
              <button
                onClick={() =>
                  setShowColorPicker(
                    showColorPicker === "ribbon" ? null : "ribbon"
                  )
                }
                className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded transition-colors flex items-center gap-1"
              >
                <Ribbon size={12} />
                {showColorPicker === "ribbon" ? "Hide" : "Custom"}
              </button>
            </div>

            {showColorPicker === "ribbon" && (
              <div className="mb-3 p-3 bg-gray-50 rounded">
                <div className="flex items-center space-x-3 mb-3">
                  <input
                    type="color"
                    value={customization.ribbonColor}
                    onChange={(e) =>
                      handleColorChange("ribbon", e.target.value)
                    }
                    className="w-full h-8 cursor-pointer rounded border border-gray-300"
                  />
                  <div className="text-sm">
                    <div className="font-mono">{customization.ribbonColor}</div>
                    <div className="text-gray-500 text-xs">HEX</div>
                  </div>
                </div>
              </div>
            )}

            <div className={`grid ${getGridCols("colors")} gap-2`}>
              {colorOptions
                .filter((c) => c.category === "ribbon")
                .map((color) => (
                  <button
                    key={color.value}
                    className={`h-8 rounded transition-all duration-200 ${
                      customization.ribbonColor === color.value
                        ? "ring-2 ring-gray-900 ring-offset-1 scale-105"
                        : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.value }}
                    onClick={() => handleColorChange("ribbon", color.value)}
                    title={color.name}
                  />
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Effects Tab Content */}
      {activeTab === "effects" && (
        <div className="space-y-4">
          {/* Surface Effects */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={18} className="text-gray-700" />
              <h3 className="text-sm font-medium text-gray-900">
                Surface Effects
              </h3>
            </div>

            <div className="space-y-6">
              {/* Shine Effect */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <label className="block text-sm font-medium text-gray-900">
                      Shine Effect
                    </label>
                    <p className="text-xs text-gray-500">
                      Adjust surface glossiness
                    </p>
                  </div>
                  <div className="text-sm font-medium bg-gray-100 px-3 py-1 rounded">
                    {customization.shine.toFixed(1)}
                  </div>
                </div>

                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={customization.shine}
                    onChange={(e) =>
                      updateCustomization("shine", parseFloat(e.target.value))
                    }
                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gray-900"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Circle size={12} />
                      <span>Matte</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Sparkles size={12} />
                      <span>Glossy</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Metallic Effect */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <label className="block text-sm font-medium text-gray-900">
                      Metallic Effect
                    </label>
                    <p className="text-xs text-gray-500">
                      Adjust metal appearance
                    </p>
                  </div>
                  <div className="text-sm font-medium bg-gray-100 px-3 py-1 rounded">
                    {customization.metallic.toFixed(1)}
                  </div>
                </div>

                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={customization.metallic}
                    onChange={(e) =>
                      updateCustomization(
                        "metallic",
                        parseFloat(e.target.value)
                      )
                    }
                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gray-900"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Box size={12} />
                      <span>Plastic</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Box size={12} />
                      <span>Metal</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Animation */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-4">
              <RotateCw size={18} className="text-gray-700" />
              <h3 className="text-sm font-medium text-gray-900">
                Animation Controls
              </h3>
            </div>

            <div className="space-y-4">
              {/* Rotation Speed */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <label className="block text-sm font-medium text-gray-900">
                      Rotation Speed
                    </label>
                    <p className="text-xs text-gray-500">
                      Control auto-rotation speed
                    </p>
                  </div>
                  <div className="text-sm font-medium bg-gray-100 px-3 py-1 rounded">
                    {customization.rotationSpeed.toFixed(1)}
                  </div>
                </div>

                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    value={customization.rotationSpeed}
                    onChange={(e) =>
                      updateCustomization(
                        "rotationSpeed",
                        parseFloat(e.target.value)
                      )
                    }
                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gray-900"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Slow</span>
                    <span>Normal</span>
                    <span>Fast</span>
                  </div>
                </div>
              </div>

              {/* Animation Toggles */}
              <div className="space-y-3">
                {/* Auto Rotation Toggle */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <RotateCw size={16} className="text-gray-700" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Auto Rotation
                      </p>
                      <p className="text-xs text-gray-500">
                        Continuous 360° spinning
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      updateCustomization(
                        "isRotating",
                        !customization.isRotating
                      )
                    }
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      customization.isRotating
                        ? "bg-gray-900"
                        : "bg-gray-200 hover:bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                        customization.isRotating
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                {/* Float Animation Toggle */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CloudSun size={16} className="text-gray-700" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Float Animation
                      </p>
                      <p className="text-xs text-gray-500">
                        Gentle up/down motion
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      updateCustomization(
                        "floatAnimation",
                        !customization.floatAnimation
                      )
                    }
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      customization.floatAnimation
                        ? "bg-gray-900"
                        : "bg-gray-200 hover:bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                        customization.floatAnimation
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Lighting */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb size={18} className="text-gray-700" />
              <h3 className="text-sm font-medium text-gray-900">
                Lighting Controls
              </h3>
            </div>

            <div className="space-y-4">
              {/* Ambient Light */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <label className="block text-sm font-medium text-gray-900">
                      Ambient Light
                    </label>
                    <p className="text-xs text-gray-500">
                      Adjust overall brightness
                    </p>
                  </div>
                  <div className="text-sm font-medium bg-gray-100 px-3 py-1 rounded">
                    {customization.ambientLight.toFixed(1)}
                  </div>
                </div>

                <div className="space-y-2">
                  <input
                    type="range"
                    min="0.1"
                    max="1"
                    step="0.1"
                    value={customization.ambientLight}
                    onChange={(e) =>
                      updateCustomization(
                        "ambientLight",
                        parseFloat(e.target.value)
                      )
                    }
                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gray-900"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Moon size={12} />
                      <span>Dark</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Sun size={12} />
                      <span>Bright</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Shadows Toggle */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap size={16} className="text-gray-700" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Shadow Effects
                    </p>
                    <p className="text-xs text-gray-500">
                      Realistic depth and shadows
                    </p>
                  </div>
                </div>
                <button
                  onClick={() =>
                    updateCustomization("shadows", !customization.shadows)
                  }
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    customization.shadows
                      ? "bg-gray-900"
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                      customization.shadows ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Export Section */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <Download size={18} className="text-gray-700" />
          <h3 className="text-sm font-medium text-gray-900">Export & Share</h3>
        </div>

        <div className="space-y-3">
          <button
            onClick={exportDesign}
            className="w-full h-10 bg-gray-900 hover:bg-gray-800 text-white rounded transition-colors text-sm flex items-center justify-center gap-2"
          >
            <Download size={16} />
            Export as JSON
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                const canvas = document.querySelector("canvas");
                if (canvas) {
                  const link = document.createElement("a");
                  link.download = `giftbox-${Date.now()}.png`;
                  link.href = canvas.toDataURL();
                  link.click();
                }
              }}
              className="h-10 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors text-sm flex items-center justify-center gap-2"
            >
              <Camera size={16} />
              Screenshot
            </button>

            <button
              onClick={() => alert("Copy link to share your design!")}
              className="h-10 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors text-sm flex items-center justify-center gap-2"
            >
              <Link2 size={16} />
              Share Link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
