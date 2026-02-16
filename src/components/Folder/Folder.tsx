import React from "react";
import "./Folder.scss";

import DoublePaw from "@detail/double-paw.svg";
import PurpleDoublePaw from "@detail/purple-double-paw.svg";
import Mouse from "@detail/mouse-toy.svg";
import DarkMouse from "@detail/purple-mouse-toy.svg";

interface FolderProps {
  color: string;
  text?: string;
  textColor?: string;
  showIcons?: boolean;
  purple?: boolean;
  width?: number | string;
  height?: number | string;
  earText?: string;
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
  earText,
  children,
}) => {
  const image = purple ? PurpleDoublePaw : DoublePaw;
  const mouse = purple ? DarkMouse : Mouse;

  const numericWidth = typeof width === "number" ? width : DEFAULT_WIDTH;
  const scale = numericWidth / DEFAULT_WIDTH;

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
            "--paw-size": `${50 * scale}px`,
            "--mouse-size": `${20 * scale}px`,
            "--ear-text-size": `${1 * scale}rem`,
          } as React.CSSProperties
        }
      >
        <span className="folder-ear">
          {earText && (
            <span className="folder-ear-text philosopher-regular cursor-pointer">
              {earText}
            </span>
          )}
        </span>

        <div className="folder-body">
          {showIcons && (
            <div className="folder-icons">
              <figure className="paw-container">
                <img
                  src={image}
                  className="double-paw select-none"
                  draggable="false"
                  alt="Paw Icon"
                />
              </figure>

              <figure className="mouse-container">
                <img
                  src={mouse}
                  className="mouse select-none"
                  draggable="false"
                  alt="Mouse Toy"
                />
              </figure>
            </div>
          )}

          {children
            ? children
            : text && (
              <p className="folder-text philosopher-bold pointer-events-none select-none">
                {text}
              </p>
            )}
        </div>
      </div>
    </div>
  );
};

export default Folder;
