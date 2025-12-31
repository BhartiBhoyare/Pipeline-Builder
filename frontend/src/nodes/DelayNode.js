import { BaseNode } from "./BaseNode";
import { MdOutlineTimer } from "react-icons/md";
import { nodeInputStyle, handleFocus, handleBlur } from "./nodeInputStyle";

export const DelayNode = ({ id }) => {
  return (
    <BaseNode
      title="Delay"
      icon={<MdOutlineTimer />}
      inputs={[`${id}-in`]}
      outputs={[`${id}-out`]}
    >
      <input
        style={nodeInputStyle}
        onFocus={handleFocus}
        onBlur={handleBlur}
        type="number"
        placeholder="ms"
      />
    </BaseNode>
  );
};
