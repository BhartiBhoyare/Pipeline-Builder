// LLMNode.js
import { BaseNode } from "./BaseNode";
import { nodeInputStyle, handleFocus, handleBlur } from "./nodeInputStyle";
import { FiCpu } from "react-icons/fi";

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      title="LLM"
      icon={<FiCpu />}
      inputs={[`${id}-prompt`]}
      outputs={[`${id}-response`]}
    >
      <select style={nodeInputStyle} onFocus={handleFocus} onBlur={handleBlur}>
        <option>GPT-3.5</option>
        <option>GPT-4</option>
      </select>
    </BaseNode>
  );
};
