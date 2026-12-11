import { images } from '../../data/images';
import { personal } from '../../data/personal';
import { asset } from '../../lib/site';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';

export function Resume() {
  const cv = asset(personal.cvPath);

  return (
    <div id="resume" className="resume" role="region" aria-labelledby="resume-title">
      <div className="resume__head">
        <div>
          <h3 id="resume-title" className="resume__title">My resume</h3>
          <p className="resume__who">{personal.name} · Software Developer</p>
        </div>
        <span className="resume__chip">PDF</span>
      </div>

      <a className="resume__papers" href={cv} target="_blank" rel="noopener" aria-label="Open the resume as a PDF in a new tab">
        <span className="resume__sheet resume__sheet--back" />
        <span className="resume__sheet resume__sheet--front">
          <Img image={images.resumePreview} sizes="250px" />
        </span>
        <span className="resume__open">1 page · Open <Icon name="arrowUpRight" size={13} /></span>
      </a>

      <div className="resume__btns">
        <a className="resume__btn resume__btn--main" href={cv} download={personal.cvFileName}>
          Download CV <Icon name="download" size={17} />
        </a>
        <a className="resume__btn" href={cv} target="_blank" rel="noopener">
          View<span className="sr-only"> resume (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
