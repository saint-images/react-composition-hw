import type { LiveStream } from "../types";
import LiveStreamItem from "./LiveStreamItem";

export type LiveStreamsProps = {
  streams: LiveStream[];
};

export default function LiveStreams({ streams }: LiveStreamsProps) {
  return (
    <div className="live-streams-widget">
      <h3>Эфир</h3>
      <ul>
        {streams.map((item, index) => (
          <LiveStreamItem stream={item} key={index} />
        ))}
      </ul>
    </div>
  );
}
