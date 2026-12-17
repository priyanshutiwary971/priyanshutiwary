import './bento-grid.css';
import { ServiceIcon } from './service-icons.jsx';

const soundBars = [22, 42, 30, 68, 48, 86, 38, 72, 26, 58, 34, 78, 45, 62, 28];
const gradeColors = ['#102849', '#2e6da8', '#75b9e8', '#c8eaff', '#f5f7fa'];

function Card({ number, title, description, icon, wide = false, children }) {
  return (
    <article className={`dh-bgrid-card${wide ? ' dh-bgrid-card--wide' : ''}`}>
      <div className="dh-bgrid-card-head">
        <span className="dh-bgrid-number">{number}</span>
        <ServiceIcon name={icon}/>
      </div>
      <div className="dh-bgrid-art">{children}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

export function BentoGrid() {
  return (
    <div className="dh-bgrid-grid">
      <Card number="01" icon="edit" wide title="Editing" description="Premiere Pro, pacing and structure.">
        <div className="dh-bgrid-timeline" aria-hidden="true">
          <span>V1</span><div><i className="timeline-cut timeline-cut--one"/><i className="timeline-cut timeline-cut--two"/><i className="timeline-cut timeline-cut--three"/></div>
          <span>A1</span><div><i className="timeline-audio"/></div>
          <span>V2</span><div><i className="timeline-cut timeline-cut--four"/><i className="timeline-cut timeline-cut--five"/></div>
        </div>
      </Card>
      <Card number="02" icon="motion" title="Motion & titles" description="After Effects, titles and lyric visuals.">
        <div className="dh-bgrid-keyframes" aria-hidden="true"><i/><i/><i/><span/><span/></div>
      </Card>
      <Card number="03" icon="sound" title="Sound design" description="Texture, transitions and a considered mix.">
        <div className="dh-bgrid-waveform" aria-hidden="true">{soundBars.map((height, i)=><i key={i} style={{'--bar-height': height+'%'}}/>)}</div>
      </Card>
      <Card number="04" icon="color" title="Color grading" description="A finish shaped around the feeling of the film.">
        <div className="dh-bgrid-palette" aria-hidden="true">{gradeColors.map(color=><i key={color} style={{'--swatch':color}}/>)}<span><b/><b/><b/></span></div>
      </Card>
      <Card number="05" icon="edit" title="Storytelling" description="Clear rhythm, purposeful cuts and a strong point of view.">
        <div className="dh-bgrid-story" aria-hidden="true"><i/><i/><i/><i/><span/><span/></div>
      </Card>
    </div>
  );
}
