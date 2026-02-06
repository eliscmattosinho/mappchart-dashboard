import React from "react";
import "./Folder.scss";

import DoublePaw from "../../assets/double-paw.svg";
import PurpleDoublePaw from "../../assets/purple-double-paw.svg";
import Mouse from "../../assets/mouse-toy.svg";
import DarkMouse from "../../assets/purple-mouse-toy.svg";

interface FolderProps {
  color: string;
  textColor?: string;
  text: string;
  showIcons?: boolean;
  purple?: boolean;
}

const Folder: React.FC<FolderProps> = ({
  color,
  textColor,
  text,
  showIcons,
  purple,
}) => {
  const image = purple ? PurpleDoublePaw : DoublePaw;
  const mouse = purple ? DarkMouse : Mouse;

  return (
    <div className="folder-container">
      <div
        className="folder"
        style={
          {
            "--folder-color": color,
            "--text-color": textColor || "#000000",
          } as React.CSSProperties
        }
      >
        <span className="folder-ear"></span>

        <div className="folder-body">
          {showIcons && (
            <div className="folder-icons">
              <figure className="paw-container">
                <img
                  src={image}
                  className="double-paw"
                  width="50"
                  alt="Paw Icon"
                />
              </figure>
              <figure className="mouse-container">
                <img src={mouse} className="mouse" width="20" alt="Mouse Toy" />
              </figure>
            </div>
          )}
          <p className="folder-text philosopher-bold">{text}</p>
        </div>
      </div>
    </div>
  );
};

export default Folder;
