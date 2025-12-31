import { BaseNode } from "./BaseNode";
import { MdOutlineArticle } from "react-icons/md";

export const LoggerNode = ({ id }) => {
  return (
    <BaseNode
      title="Logger"
      icon={<MdOutlineArticle />}
      inputs={[`${id}-log`]}
    />
  );
};
