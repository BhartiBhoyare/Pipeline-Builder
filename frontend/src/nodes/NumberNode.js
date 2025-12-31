import { BaseNode } from "./BaseNode";
import { MdNumbers } from "react-icons/md";
import { nodeInputStyle, handleFocus, handleBlur } from "./nodeInputStyle";

export const NumberNode = ({ id }) => {
  return (
    <BaseNode title="Number" icon={<MdNumbers />} outputs={[`${id}-value`]}>
      <input
        style={nodeInputStyle}
        onFocus={handleFocus}
        onBlur={handleBlur}
        type="number"
        placeholder="Enter number"
      />
    </BaseNode>
  );
};
