import React from 'react';
import { education } from '../data/portfolioData';

export default function Education() {
  const school = education.filter((e) => e.kind === 'school');
  const events = education.filter((e) => e.kind !== 'school');

  return (
    <section id="education">
      <div className="eyebrow">
        <span>education</span>
      </div>
      <h2>School and events</h2>
      {school.map((e) => (
        <div className="edurow" key={e.name}>
          <b>{e.name}</b>
          <span>{e.what}</span>
          <small>{e.where}</small>
        </div>
      ))}
      <div className="roles">
        {events.map((e) => (
          <article className={`card role${e.image ? '' : ' noimg'}`} key={e.name}>
            {e.image && (
              <div className="pic">
                <span className="bg" style={{ backgroundImage: `url(${e.image})` }} aria-hidden="true" />
                <img src={e.image} alt={e.alt} loading="lazy" />
              </div>
            )}
            <div className="body">
              <h4>{e.name}</h4>
              <p>{e.what}</p>
              <small>{e.where}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}