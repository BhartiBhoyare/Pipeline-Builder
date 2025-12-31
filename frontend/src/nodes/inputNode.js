// InputNode.js
import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { nodeInputStyle, handleFocus, handleBlur } from "./nodeInputStyle";
import { FiLogIn } from "react-icons/fi";

export const InputNode = ({ id, data }) => {
  const [name, setName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );
  const [type, setType] = useState(data?.inputType || "Text");

  return (
    <BaseNode title="Input" icon={<FiLogIn />} outputs={[`${id}-value`]}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Input name"
        style={nodeInputStyle}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        style={{ ...nodeInputStyle, marginTop: 6 }}
        onFocus={handleFocus}
        onBlur={handleBlur}
      >
        <option value="Text">Text</option>
        <option value="File">File</option>
      </select>
    </BaseNode>
  );
};
