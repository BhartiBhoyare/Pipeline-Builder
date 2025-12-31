import { BaseNode } from "./BaseNode";
import { HiOutlineGlobeAlt } from "react-icons/hi";
import { nodeInputStyle, handleFocus, handleBlur } from "./nodeInputStyle";

export const ApiNode = ({ id }) => {
  return (
    <BaseNode
      title="API"
      icon={<HiOutlineGlobeAlt />}
      inputs={[`${id}-trigger`]}
      outputs={[`${id}-response`]}
    >
      <input
        style={nodeInputStyle}
        onFocus={handleFocus}
        onBlur={handleBlur}
        type="text"
        placeholder="API URL"
      />
    </BaseNode>
  );
};
