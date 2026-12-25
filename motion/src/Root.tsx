import {Composition} from 'remotion';
import {Test} from './Test';
import {Coquette} from './coquette/Coquette';
import TL from './coquette/timeline.json';

// Format vertical 9:16 (statut WhatsApp, TikTok, Reels).
export const Root = () => (
  <>
    <Composition id="Test" component={Test} width={1080} height={1920} fps={30} durationInFrames={90} />
    <Composition id="Coquette" component={Coquette} width={1080} height={1920} fps={TL.fps}
      durationInFrames={Math.round(TL.duration * TL.fps)} defaultProps={{audio: false}} />
  </>
);
