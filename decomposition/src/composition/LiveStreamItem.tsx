import type { LiveStream } from "../types";

export type LiveStreamItemProps = {
  stream: LiveStream;
};

export default function LiveStreamItem({ stream }: LiveStreamItemProps) {
  return (
    <li>
      <a href={stream.link} className="live-stream__title">{stream.title}</a>
      <span className="live-stream__channel">{stream.channel}</span>
    </li>
  );
}
