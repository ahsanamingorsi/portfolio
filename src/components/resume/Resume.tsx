import { images } from '../../data/images';
import { personal } from '../../data/personal';
import { asset } from '../../lib/site';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';
import { SubSection } from '../ui/SubSection';

export function Resume() {
  const cv = asset(personal.cvPath);

  return (
    <SubSection id="resume" title="Resume" lead="The one-page CV.">
      <a className="resume__preview" href={cv} target="_blank" rel="noopener" aria-label="Open the CV as a PDF in a new tab">
        <Img image={images.resumePreview} sizes="(max-width: 900px) 92vw, 340px" />
        <span>PDF, 1 page <Icon name="arrowUpRight" size={14} /></span>
      </a>
      <div className="section__actions">
        <a className="btn btn--primary" href={cv} target="_blank" rel="noopener"><Icon name="eye" size={16} /> View CV</a>
        <a className="btn" href={cv} download={personal.cvFileName}><Icon name="download" size={16} /> Download CV</a>
      </div>
    </SubSection>
  );
}
