// OutputNode.js
import { BaseNode } from "./BaseNode";
import { nodeInputStyle, handleFocus, handleBlur } from "./nodeInputStyle";
import { FiLogOut } from "react-icons/fi";

export const OutputNode = ({ id }) => {
  return (
    <BaseNode title="Output" icon={<FiLogOut />} inputs={[`${id}-value`]}>
      <input
        type="text"
        placeholder="Output name"
        style={nodeInputStyle}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
    </BaseNode>
  );
};
