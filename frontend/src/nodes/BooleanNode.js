import { BaseNode } from "./BaseNode";
import { BsToggleOn } from "react-icons/bs";
import { nodeInputStyle, handleFocus, handleBlur } from "./nodeInputStyle";

export const BooleanNode = ({ id }) => {
  return (
    <BaseNode title="Boolean"  icon={<BsToggleOn />} outputs={[`${id}-bool`]}>
      <select style={nodeInputStyle} onFocus={handleFocus} onBlur={handleBlur}>
        <option>true</option>
        <option>false</option>
      </select>
    </BaseNode>
  );
};
