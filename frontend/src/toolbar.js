// toolbar.js

import { DraggableNode } from "./draggableNode";
import { MdOutlineArticle, MdOutlineTimer, MdNumbers } from "react-icons/md";
import { HiOutlineGlobeAlt } from "react-icons/hi";
import { BsToggleOn } from "react-icons/bs";
import { FiLogIn, FiCpu, FiLogOut, FiEdit3 } from "react-icons/fi";

export const PipelineToolbar = () => {
  return (
    <div>
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          justifyContent: "center",
        }}
      >
        <DraggableNode type="customInput" icon={<FiLogIn />} label="Input" />
        <DraggableNode type="llm" icon={<FiCpu />} label="LLM" />
        <DraggableNode type="customOutput" icon={<FiLogOut />} label="Output" />
        <DraggableNode type="text" icon={<FiEdit3 />} label="Text" />
        {/* New nodes  */}
        <DraggableNode type="number" icon={<MdNumbers />} label="Number" />
        <DraggableNode type="boolean"  icon={<BsToggleOn />} label="Boolean" />
        <DraggableNode type="delay"  icon={<MdOutlineTimer />} label="Delay" />
        <DraggableNode type="api"  icon={<HiOutlineGlobeAlt />} label="API" />
        <DraggableNode type="logger" icon={<MdOutlineArticle />} label="Logger" />
      </div>
    </div>
  );
};
