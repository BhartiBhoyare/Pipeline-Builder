// TextNode.js
import { useState, useEffect, useRef } from "react";
import { BaseNode } from "./BaseNode";
import { nodeInputStyle, handleFocus, handleBlur } from "./nodeInputStyle";
import { FiEdit3 } from "react-icons/fi";

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "");
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  // auto resize
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }, [text]);

  // extract variables
  useEffect(() => {
    const found = new Set();
    let match;
    while ((match = VARIABLE_REGEX.exec(text)) !== null) {
      found.add(match[1]);
    }
    setVariables([...found]);
  }, [text]);
  

  return (
    <BaseNode
      title="Text"
      icon={<FiEdit3 />}
      inputs={variables.map((v) => `${id}-${v}`)}
    >
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type text… use {{variable}}"
        style={{
          ...nodeInputStyle,
          resize: "none",
          minHeight: 40,
        }}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
    </BaseNode>
  );
};
