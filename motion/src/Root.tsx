import {Composition} from 'remotion';
import {Test} from './Test';

// Format vertical 9:16 (statut WhatsApp, TikTok, Reels), 3 s à 30 images/s.
export const Root = () => (
  <Composition id="Test" component={Test} width={1080} height={1920} fps={30} durationInFrames={90} />
);
