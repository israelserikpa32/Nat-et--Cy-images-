import {Composition} from 'remotion';
import {Test} from './Test';
import {Coquette} from './coquette/Coquette';
import TL from './coquette/timeline.json';
import {Esther} from './esther/Esther';
import ETL from './esther/timeline.json';
import {Agibat} from './agibat/Agibat';
import ATL from './agibat/timeline.json';

// Format vertical 9:16 (statut WhatsApp, TikTok, Reels).
export const Root = () => (
  <>
    <Composition id="Test" component={Test} width={1080} height={1920} fps={30} durationInFrames={90} />
    <Composition id="Coquette" component={Coquette} width={1080} height={1920} fps={TL.fps}
      durationInFrames={Math.round(TL.duration * TL.fps)} defaultProps={{audio: false}} />
    <Composition id="Esther" component={Esther} width={1080} height={1920} fps={ETL.fps}
      durationInFrames={Math.round(ETL.duration * ETL.fps)} defaultProps={{audio: false}} />
    <Composition id="Agibat" component={Agibat} width={1080} height={1920} fps={ATL.fps}
      durationInFrames={Math.round(ATL.duration * ATL.fps)} defaultProps={{audio: false}} />
  </>
);
