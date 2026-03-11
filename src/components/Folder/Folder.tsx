import React, { useState, useEffect } from "react";
import "./Folder.scss";

import DoublePaw from "@detail/double-paw.svg";
import PurpleDoublePaw from "@detail/purple-double-paw.svg";
import Mouse from "@detail/mouse-toy.svg";
import DarkMouse from "@detail/purple-mouse-toy.svg";

export interface FolderProps {
  color: string;
  text?: string;
  textColor?: string;
  showIcons?: boolean;
  purple?: boolean;
  width?: number | string;
  height?: number | string;
  ear?: React.ReactNode;
  children?: React.ReactNode;
}

const DEFAULT_WIDTH = 300;
const DEFAULT_HEIGHT = 230;

const Folder: React.FC<FolderProps> = ({
  color,
  text,
  textColor = "#181818",
  showIcons = false,
  purple = false,
  width = DEFAULT_WIDTH,
  height = DEFAULT_HEIGHT,
  ear,
  children,
}) => {
  const image = purple ? PurpleDoublePaw : DoublePaw;
  const mouse = purple ? DarkMouse : Mouse;

  const [numericWidth, setNumericWidth] = useState(DEFAULT_WIDTH);

  useEffect(() => {
    const calculateWidth = () => {
      if (typeof width === "number") {
        setNumericWidth(width);
        return;
      }

      if (typeof width === "string" && width.includes("vw")) {
        const vw = parseFloat(width);
        setNumericWidth((window.innerWidth * vw) / 100);
        return;
      }

      setNumericWidth(DEFAULT_WIDTH);
    };

    calculateWidth();

    window.addEventListener("resize", calculateWidth);
    return () => window.removeEventListener("resize", calculateWidth);
  }, [width]);

  const scale = numericWidth / DEFAULT_WIDTH;

  // Dimensões calculadas para as imagens (CLS prevention)
  const pawSize = 50 * scale;
  const mouseSize = 20 * scale;

  return (
    <div className="folder-container">
      <div
        className="folder"
        style={
          {
            "--folder-color": color,
            "--text-color": textColor,
            "--folder-width": typeof width === "number" ? `${width}px` : width,
            "--folder-height":
              typeof height === "number" ? `${height}px` : height,
            "--text-size": `${1.8 * scale}rem`,
            "--paw-size": `${pawSize}px`,
            "--mouse-size": `${mouseSize}px`,
            "--ear-text-size": `${1 * scale}rem`,
          } as React.CSSProperties
        }
      >
        <span className="folder-ear">{ear}</span>

        <div className="folder-body">
          {showIcons && (
            <div className="folder-icons">
              <figure className="paw-container">
                <img
                  src={image}
                  className="double-paw select-none"
                  width={pawSize}
                  height={pawSize}
                  loading="eager"
                  draggable="false"
                  alt="Paw Icon"
                />
              </figure>

              <figure className="mouse-container">
                <img
                  src={mouse}
                  className="mouse select-none"
                  width={mouseSize}
                  height={mouseSize}
                  loading="eager"
                  draggable="false"
                  alt="Mouse Toy"
                />
              </figure>
            </div>
          )}

          {children ? (
            children
          ) : (
            <p
              className={`folder-text philosopher-bold pointer-events-none select-none ${!text ? "is-loading" : ""}`}
            >
              {text || "\u00A0"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Folder;
