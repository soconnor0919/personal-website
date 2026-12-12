import { ArrowUpRight, ImagePlus, Images } from "lucide-react";

export function ManyanglesPreview() {
  return (
    <div
      className="manyangles-preview"
      role="img"
      aria-label="Illustration of a generic Manyangles shared album with guest photo tiles"
    >
      <div className="manyangles-demo" aria-hidden="true">
        <div className="manyangles-demo-bar">
          <span className="manyangles-demo-bar-title"><Images size={15} /> Shared album</span>
          <span className="manyangles-demo-share">Share album <ArrowUpRight size={13} /></span>
        </div>
        <div className="manyangles-demo-content">
          <div className="manyangles-demo-intro">
            <span>GUEST GALLERY</span>
            <strong>Every angle, in one place.</strong>
            <p>A shared home for the moments everyone captured.</p>
          </div>
          <div className="manyangles-demo-photos">
            <div className="manyangles-demo-photo manyangles-demo-photo--one"><span /></div>
            <div className="manyangles-demo-photo manyangles-demo-photo--two"><span /></div>
            <div className="manyangles-demo-photo manyangles-demo-photo--three"><span /></div>
            <div className="manyangles-demo-photo manyangles-demo-photo--four"><span /></div>
          </div>
          <div className="manyangles-demo-bottom">
            <span><ImagePlus size={15} /> Photos from everyone, together</span>
            <span>Original quality</span>
          </div>
        </div>
      </div>
    </div>
  );
}
