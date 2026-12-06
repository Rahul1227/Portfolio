'use client';

import { useState } from 'react';
import type { ProjectMedia } from '@/content/media';

export default function DemoVideo({ video }: { video: NonNullable<ProjectMedia['video']> }) {
  const [failed, setFailed] = useState(false);
  return <figure className="video-figure">
    {failed ? <p>The recording couldn’t be loaded. The case study below describes the workflow.</p> : <video controls playsInline preload="none" poster={video.poster} aria-label={video.title} onError={() => setFailed(true)}>
      <source src={video.src} type="video/mp4" />
      <track kind="captions" src={video.captions} srcLang="en" label="English" default />
      Your browser does not support this video. <a href={video.transcript}>Read the demonstration transcript</a>.
    </video>}
    <figcaption>{video.title} · <a className="text-link" href={video.transcript}>Read transcript</a></figcaption>
  </figure>;
}
