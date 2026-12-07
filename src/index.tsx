import { Composition, registerRoot } from 'remotion';
import { PopUpBook } from './PopUpBook';
import './paper.css';

function Root() {
  return <Composition
    id="PopUpBook"
    component={PopUpBook}
    width={1920}
    height={1080}
    fps={30}
    durationInFrames={1146}
  />;
}

registerRoot(Root);
