import { HOME_HTML } from './homeHtml';
import Cv5Behaviour from './Cv5Behaviour';

/** The Version 5 canvas, verbatim. See scripts/build-cv5.py. */
export default function Cv5Home() {
  return (
    <>
      <div className="cv5" dangerouslySetInnerHTML={{ __html: HOME_HTML }} />
      <Cv5Behaviour />
    </>
  );
}
