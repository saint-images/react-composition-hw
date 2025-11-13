import type { Tool } from "../types";

export type ToolsProps = {
  tools: Tool[];
};

export default function Tools({ tools }: ToolsProps) {
  return (
    <div className="tools-list">
      {tools.map((tool, index) => (
        <a href={tool.link} className="tools-item" key={index}>
          {tool.title}
        </a>
      ))}
      <a href="/" className="tools-item">ещё</a>
    </div>
  );
}
