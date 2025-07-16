"use client";
import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  Fragment,
} from "react";
import {
  faPen,
  faSquare,
  faCircle,
  faFont,
  faHand,
  faRotateLeft,
  faTrash,
  faMagnifyingGlassPlus,
  faMagnifyingGlassMinus,
  faEraser,
  faRotateBack,
  faRotateForward,
  faArrowsUpDownLeftRight,
  faMessage,
  faImage,
  faPlus,
  faMinus,
  faRotateRight,
  faCopy,
  faShare,
  faChalkboard,
  faArrowRight,
} from "@fortawesome/pro-light-svg-icons";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

// Type definitions
type ToolType =
  | "select"
  | "hand"
  | "pen"
  | "eraser"
  | "rectangle"
  | "circle"
  | "text"
  | "arrow";

interface Point {
  x: number;
  y: number;
}

interface BaseElement {
  id: number;
  color: string;
  strokeWidth?: number;
}

interface PathElement extends BaseElement {
  type: "path";
  path: Point[];
}

interface ShapeElement extends BaseElement {
  type: "rectangle" | "circle" | "arrow";
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

interface TextElement extends BaseElement {
  type: "text";
  x: number;
  y: number;
  text: string;
  fontSize: number;
}

type Element = PathElement | ShapeElement | TextElement;

interface ToolButtonProps {
  toolName: string;
  icon: IconDefinition;
  isActive?: boolean;
  onClick: () => void;
  tooltip: string;
}

const MiroClone: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [tool, setTool] = useState<ToolType>("select");
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [elements, setElements] = useState<Element[]>([]);
  const [history, setHistory] = useState<Element[][]>([[]]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);
  const [currentPath, setCurrentPath] = useState<Point[]>([]);
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [panStart, setPanStart] = useState<Point>({ x: 0, y: 0 });
  const [offset, setOffset] = useState<Point>({ x: 400, y: 300 });
  const [scale, setScale] = useState<number>(1);
  const [color, setColor] = useState<string>("#1e40af");
  const [strokeWidth, setStrokeWidth] = useState<number>(2);
  const [isAddingText, setIsAddingText] = useState<boolean>(false);
  const [textInput, setTextInput] = useState<string>("");
  const [textPosition, setTextPosition] = useState<Point>({ x: 0, y: 0 });
  const [selectedElement, setSelectedElement] = useState<Element | null>(null);
  const [showColorPalette, setShowColorPalette] = useState<boolean>(false);
  const router = useRouter();
  const navigate = useNavigation();

  const colors: string[] = [
    "#1e40af",
    "#dc2626",
    "#059669",
    "#7c2d12",
    "#7c3aed",
    "#db2777",
    "#ea580c",
    "#65a30d",
    "#0891b2",
    "#000000",
  ];

  const addToHistory = useCallback(
    (newElements: Element[]): void => {
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push([...newElements]);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    },
    [history, historyIndex],
  );

  const undo = useCallback((): void => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setElements(history[historyIndex - 1]);
    }
  }, [history, historyIndex]);

  const redo = useCallback((): void => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setElements(history[historyIndex + 1]);
    }
  }, [history, historyIndex]);

  const getMousePos = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>): Point => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return { x: 0, y: 0 };

      return {
        x: (e.clientX - rect.left - offset.x) / scale,
        y: (e.clientY - rect.top - offset.y) / scale,
      };
    },
    [offset, scale],
  );

  const startDrawing = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>): void => {
      if (tool === "hand") {
        setIsPanning(true);
        setPanStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
        return;
      }

      if (tool === "text") {
        const pos = getMousePos(e);
        setTextPosition(pos);
        setIsAddingText(true);
        return;
      }

      if (tool === "eraser") {
        const pos = getMousePos(e);
        const elementToDelete = elements.find((el) => {
          if (el.type === "path") {
            return el.path.some(
              (point) =>
                Math.abs(point.x - pos.x) < 15 &&
                Math.abs(point.y - pos.y) < 15,
            );
          } else if (el.type === "rectangle") {
            return (
              pos.x >= Math.min(el.startX, el.endX) &&
              pos.x <= Math.max(el.startX, el.endX) &&
              pos.y >= Math.min(el.startY, el.endY) &&
              pos.y <= Math.max(el.startY, el.endY)
            );
          } else if (el.type === "circle") {
            const centerX = (el.startX + el.endX) / 2;
            const centerY = (el.startY + el.endY) / 2;
            const radius =
              Math.sqrt(
                Math.pow(el.endX - el.startX, 2) +
                  Math.pow(el.endY - el.startY, 2),
              ) / 2;
            const distance = Math.sqrt(
              Math.pow(pos.x - centerX, 2) + Math.pow(pos.y - centerY, 2),
            );
            return distance <= radius;
          } else if (el.type === "text") {
            return Math.abs(pos.x - el.x) < 50 && Math.abs(pos.y - el.y) < 20;
          } else if (el.type === "arrow") {
            const distance =
              Math.abs(
                (el.endY - el.startY) * pos.x -
                  (el.endX - el.startX) * pos.y +
                  el.endX * el.startY -
                  el.endY * el.startX,
              ) /
              Math.sqrt(
                Math.pow(el.endY - el.startY, 2) +
                  Math.pow(el.endX - el.startX, 2),
              );
            return distance < 10;
          }
          return false;
        });

        if (elementToDelete) {
          const newElements = elements.filter(
            (el) => el.id !== elementToDelete.id,
          );
          setElements(newElements);
          addToHistory(newElements);
        }
        return;
      }

      const pos = getMousePos(e);
      setIsDrawing(true);

      if (tool === "pen") {
        setCurrentPath([pos]);
      } else if (["rectangle", "circle", "arrow"].includes(tool)) {
        const newElement: ShapeElement = {
          id: Date.now(),
          type: tool as "rectangle" | "circle" | "arrow",
          startX: pos.x,
          startY: pos.y,
          endX: pos.x,
          endY: pos.y,
          color,
          strokeWidth,
        };
        setElements((prev) => [...prev, newElement]);
      }
    },
    [tool, getMousePos, offset, color, strokeWidth, elements, addToHistory],
  );

  const draw = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>): void => {
      if (isPanning) {
        setOffset({
          x: e.clientX - panStart.x,
          y: e.clientY - panStart.y,
        });
        return;
      }

      if (!isDrawing || tool === "eraser") return;

      const pos = getMousePos(e);

      if (tool === "pen") {
        setCurrentPath((prev) => [...prev, pos]);
      } else if (["rectangle", "circle", "arrow"].includes(tool)) {
        setElements((prev) => {
          const newElements = [...prev];
          const lastElement = newElements[newElements.length - 1];
          if (
            lastElement &&
            (lastElement.type === "rectangle" ||
              lastElement.type === "circle" ||
              lastElement.type === "arrow")
          ) {
            (lastElement as ShapeElement).endX = pos.x;
            (lastElement as ShapeElement).endY = pos.y;
          }
          return newElements;
        });
      }
    },
    [isDrawing, isPanning, tool, getMousePos, panStart],
  );

  const stopDrawing = useCallback((): void => {
    if (isPanning) {
      setIsPanning(false);
      return;
    }

    if (!isDrawing) return;

    if (tool === "pen" && currentPath.length > 0) {
      const newElement: PathElement = {
        id: Date.now(),
        type: "path",
        path: currentPath,
        color,
        strokeWidth,
      };
      const newElements = [...elements, newElement];
      setElements(newElements);
      addToHistory(newElements);
      setCurrentPath([]);
    } else if (["rectangle", "circle", "arrow"].includes(tool)) {
      addToHistory(elements);
    }

    setIsDrawing(false);
  }, [
    isDrawing,
    isPanning,
    tool,
    currentPath,
    color,
    strokeWidth,
    elements,
    addToHistory,
  ]);

  const addText = useCallback((): void => {
    if (textInput.trim()) {
      const newElement: TextElement = {
        id: Date.now(),
        type: "text",
        x: textPosition.x,
        y: textPosition.y,
        text: textInput,
        color,
        fontSize: 16,
      };
      const newElements = [...elements, newElement];
      setElements(newElements);
      addToHistory(newElements);
    }
    setTextInput("");
    setIsAddingText(false);
  }, [textInput, textPosition, color, elements, addToHistory]);

  const zoom = useCallback(
    (direction: "in" | "out"): void => {
      const newScale = direction === "in" ? scale * 1.2 : scale / 1.2;
      setScale(Math.max(0.1, Math.min(5, newScale)));
    },
    [scale],
  );

  const clearCanvas = (): void => {
    setElements([]);
    addToHistory([]);
  };

  const resetView = (): void => {
    setOffset({ x: 400, y: 300 });
    setScale(1);
  };

  // Handle outside clicks to close color palette
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      const target = event.target as HTMLElement;
      if (
        showColorPalette &&
        !target.closest(".color-palette") &&
        !target.closest(".color-trigger")
      ) {
        setShowColorPalette(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showColorPalette]);

  // Add a function to redraw the canvas
  const redrawCanvas = useCallback(() => {
    if (!canvasRef.current) return;

    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    // Clear the canvas
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    // Apply transformations
    ctx.save();
    ctx.translate(offset.x, offset.y);
    ctx.scale(scale, scale);

    // Draw grid
    ctx.strokeStyle = "#f1f5f9";
    ctx.lineWidth = 1 / scale;
    const gridSize = 20;
    for (
      let x = (-offset.x / scale) % gridSize;
      x < canvasRef.current.width / scale;
      x += gridSize
    ) {
      ctx.beginPath();
      ctx.moveTo(x, -offset.y / scale);
      ctx.lineTo(x, (canvasRef.current.height - offset.y) / scale);
      ctx.stroke();
    }
    for (
      let y = (-offset.y / scale) % gridSize;
      y < canvasRef.current.height / scale;
      y += gridSize
    ) {
      ctx.beginPath();
      ctx.moveTo(-offset.x / scale, y);
      ctx.lineTo((canvasRef.current.width - offset.x) / scale, y);
      ctx.stroke();
    }

    // Draw elements
    elements.forEach((element) => {
      ctx.strokeStyle = element.color;
      ctx.fillStyle = element.color;
      ctx.lineWidth = element.strokeWidth || 2;

      if (element.type === "path") {
        ctx.beginPath();
        element.path.forEach((point, index) => {
          if (index === 0) {
            ctx.moveTo(point.x, point.y);
          } else {
            ctx.lineTo(point.x, point.y);
          }
        });
        ctx.stroke();
      } else if (element.type === "rectangle") {
        const width = element.endX - element.startX;
        const height = element.endY - element.startY;
        ctx.strokeRect(element.startX, element.startY, width, height);
      } else if (element.type === "circle") {
        const centerX = (element.startX + element.endX) / 2;
        const centerY = (element.startY + element.endY) / 2;
        const radius =
          Math.sqrt(
            Math.pow(element.endX - element.startX, 2) +
              Math.pow(element.endY - element.startY, 2),
          ) / 2;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.stroke();
      } else if (element.type === "arrow") {
        const headlen = 10;
        const dx = element.endX - element.startX;
        const dy = element.endY - element.startY;
        const angle = Math.atan2(dy, dx);

        ctx.beginPath();
        ctx.moveTo(element.startX, element.startY);
        ctx.lineTo(element.endX, element.endY);
        ctx.lineTo(
          element.endX - headlen * Math.cos(angle - Math.PI / 6),
          element.endY - headlen * Math.sin(angle - Math.PI / 6),
        );
        ctx.moveTo(element.endX, element.endY);
        ctx.lineTo(
          element.endX - headlen * Math.cos(angle + Math.PI / 6),
          element.endY - headlen * Math.sin(angle + Math.PI / 6),
        );
        ctx.stroke();
      } else if (element.type === "text") {
        ctx.font = `${element.fontSize}px Inter, Arial, sans-serif`;
        ctx.fillText(element.text, element.x, element.y);
      }
    });

    // Draw current path
    if (currentPath.length > 0) {
      ctx.strokeStyle = color;
      ctx.lineWidth = strokeWidth;
      ctx.beginPath();
      currentPath.forEach((point, index) => {
        if (index === 0) {
          ctx.moveTo(point.x, point.y);
        } else {
          ctx.lineTo(point.x, point.y);
        }
      });
      ctx.stroke();
    }

    ctx.restore();
  }, [elements, currentPath, offset, scale, color, strokeWidth]);

  // Update the resize effect
  useEffect(() => {
    const updateCanvasSize = () => {
      if (canvasRef.current && containerRef.current) {
        const container = containerRef.current;
        canvasRef.current.width = container.clientWidth;
        canvasRef.current.height = container.clientHeight;
        // Redraw the canvas after resizing
        redrawCanvas();
      }
    };

    // Initial size
    updateCanvasSize();

    // Add resize observer
    const resizeObserver = new ResizeObserver(updateCanvasSize);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [redrawCanvas]); // Add redrawCanvas to dependencies

  const handleKeyPress = (
    e: React.KeyboardEvent<HTMLTextAreaElement>,
  ): void => {
    if (e.key === "Enter" && isAddingText) {
      addText();
    }
  };

  const ToolButton: React.FC<ToolButtonProps> = ({
    toolName,
    icon,
    isActive = false,
    onClick,
    tooltip,
  }) => (
    <button
      className={`tool-button ${isActive ? "active" : ""}`}
      onClick={onClick}
      title={tooltip}
    >
      <Icon icon={icon} size={20} color={isActive ? "#1e40af" : "#666"} />
    </button>
  );

  return (
    <Fragment>
      <Actionbar
        title="Canvas"
        titlePrefix={
          <Icon
            icon={faChalkboard}
            size={24}
            color="primary"
            className="mr-2"
          />
        }
        onCustomBack={() => {
          router.push(
            navigate.toSpace({
              page: routes.library.stream,
              keepContext: true,
            }),
          );
        }}
      />

      <div
        ref={containerRef}
        className="h-[calc(100vh-(60px+60px))] w-full bg-gray-50 relative overflow-hidden"
      >
        {/* Floating Vertical Toolbar */}
        <div className="absolute left-4 top-4 z-10 flex flex-col space-y-2 bg-white rounded-xl shadow-lg p-3 border border-gray-200">
          {/* Selection Tool */}
          <ToolButton
            toolName="select"
            icon={faArrowsUpDownLeftRight}
            isActive={tool === "select"}
            onClick={() => setTool("select")}
            tooltip="Select"
          />

          {/* Hand Tool */}
          <ToolButton
            toolName="hand"
            icon={faHand}
            isActive={tool === "hand"}
            onClick={() => setTool("hand")}
            tooltip="Hand"
          />

          <div className="w-full h-px bg-gray-200 my-1"></div>

          {/* Drawing Tools */}
          <ToolButton
            toolName="pen"
            icon={faPen}
            isActive={tool === "pen"}
            onClick={() => setTool("pen")}
            tooltip="Pen"
          />

          <ToolButton
            toolName="eraser"
            icon={faEraser}
            isActive={tool === "eraser"}
            onClick={() => setTool("eraser")}
            tooltip="Eraser"
          />

          <div className="w-full h-px bg-gray-200 my-1"></div>

          {/* Shape Tools */}
          <ToolButton
            toolName="rectangle"
            icon={faSquare}
            isActive={tool === "rectangle"}
            onClick={() => setTool("rectangle")}
            tooltip="Rectangle"
          />

          <ToolButton
            toolName="circle"
            icon={faCircle}
            isActive={tool === "circle"}
            onClick={() => setTool("circle")}
            tooltip="Circle"
          />

          <ToolButton
            toolName="text"
            icon={faFont}
            isActive={tool === "text"}
            onClick={() => setTool("text")}
            tooltip="Text"
          />

          <ToolButton
            toolName="arrow"
            icon={faArrowRight}
            isActive={tool === "arrow"}
            onClick={() => setTool("arrow")}
            tooltip="Arrow (A)"
          />

          <div className="w-full h-px bg-gray-200 my-1"></div>

          {/* History Controls */}
          <ToolButton
            toolName="undo"
            icon={faRotateBack}
            onClick={undo}
            tooltip="Undo"
          />

          <ToolButton
            toolName="redo"
            icon={faRotateForward}
            onClick={redo}
            tooltip="Redo"
          />

          <div className="w-full h-px bg-gray-200 my-1"></div>

          {/* Color Trigger Button */}
          <button
            onClick={() => setShowColorPalette(!showColorPalette)}
            className="color-trigger w-12 h-12 rounded-lg border-2 border-gray-300 hover:border-gray-400 transition-all duration-200 relative"
            style={{ backgroundColor: color }}
            title="Choose Color"
          >
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white rounded-full border border-gray-300 flex items-center justify-center">
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
            </div>
          </button>
        </div>

        {/* Color Palette - Only show when clicked */}
        {showColorPalette && (
          <div className="color-palette absolute left-20 top-4 z-20 bg-white rounded-xl shadow-lg p-3 border border-gray-200">
            <div className="grid grid-cols-2 gap-2">
              {colors.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setColor(c);
                    setShowColorPalette(false);
                  }}
                  className={`w-8 h-8 rounded-lg border-2 transition-all duration-200 ${
                    color === c
                      ? "border-gray-800 scale-110"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>

            {/* Stroke Width */}
            <div className="mt-3 pt-3 border-t border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">Width</span>
                <span className="text-xs text-gray-700">{strokeWidth}px</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={strokeWidth}
                onChange={(e) => setStrokeWidth(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* Zoom Controls */}
        <div className="absolute right-4 bottom-4 z-10 flex flex-col space-y-2 bg-white rounded-xl shadow-lg p-2 border border-gray-200">
          <ToolButton
            toolName="zoomIn"
            icon={faMagnifyingGlassPlus}
            onClick={() => zoom("in")}
            tooltip="Zoom In"
          />

          <div className="px-2 py-1 text-xs text-gray-600 text-center min-w-12">
            {Math.round(scale * 100)}%
          </div>

          <ToolButton
            toolName="zoomOut"
            icon={faMagnifyingGlassMinus}
            onClick={() => zoom("out")}
            tooltip="Zoom Out"
          />

          <div className="w-full h-px bg-gray-200 my-1"></div>

          <ToolButton
            toolName="reset"
            icon={faRotateLeft}
            onClick={resetView}
            tooltip="Reset View"
          />

          <ToolButton
            toolName="clear"
            icon={faTrash}
            onClick={clearCanvas}
            tooltip="Clear Canvas"
          />
        </div>

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{
            cursor:
              tool === "hand"
                ? isPanning
                  ? "grabbing"
                  : "grab"
                : tool === "eraser"
                  ? "crosshair"
                  : tool === "text"
                    ? "text"
                    : "crosshair",
          }}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
        />

        {/* Text Input Modal */}
        {isAddingText && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-xl shadow-2xl border border-gray-200 max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                Add Text
              </h3>
              <textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your text here..."
                className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                autoFocus
              />
              <div className="flex justify-end space-x-3 mt-4">
                <button
                  onClick={() => setIsAddingText(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={addText}
                  className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200"
                >
                  Add Text
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Status Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 backdrop-blur-sm border-t border-gray-200 px-4 py-2 text-xs text-gray-600 flex justify-between items-center">
          <div className="flex space-x-4">
            <span>Tool: {tool}</span>
            <span>Elements: {elements.length}</span>
            <span>Zoom: {Math.round(scale * 100)}%</span>
          </div>
          <div className="text-gray-500">
            Use keyboard shortcuts: V (Select), H (Hand), P (Pen), E (Eraser), R
            (Rectangle), C (Circle)
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default MiroClone;
