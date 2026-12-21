import { useState } from 'react'
import Modal from '../components/Modal.jsx'
import { CtaBand } from '../components/sections.jsx'
import { Button, CheckList, PageHeader, Photo } from '../components/ui.jsx'
import projects from '../data/projects.json'
import { photoUrl } from '../lib/images.js'

export default function Projects() {
  const [enlarged, setEnlarged] = useState(null)
  return (
    <>
      <PageHeader title="Our Achievements in Steel, Silicon & Lithium">
        Explore real Phalz Solar installations—complete with multi-brand inverter arrays, stacked and wheeled LiFePO4 battery banks, automatic fire-suppression engineering, and custom solar carports. Click any photo to enlarge.
      </PageHeader>
      <div className="container project-list">
        {projects.map(({ slot, category, title, location, spec, sections, hardware, photos }, index) => {
          // Damaged originals share an intact substitute, so show each picture once.
          const shown = photos.filter((photo, at) => photos.findIndex((other) => photoUrl(other) === photoUrl(photo)) === at)
          return (
            <article key={slot} id={slot} className="project-entry">
              <div className={`project-images count-${shown.length}`}>
                {shown.map((photo, at) => (
                  <button type="button" key={photo} aria-label={`Enlarge photo ${at + 1} of ${title}`} onClick={() => setEnlarged({ title, photo, slot: at === 0 ? slot : undefined })}>
                    <Photo name={photo} slot={at === 0 ? slot : undefined} alt="" ratio="4 / 5" eager={index === 0 && at === 0} />
                  </button>
                ))}
              </div>
              <div className="project-text">
                <p className="kicker">{category}</p>
                <h2>{title}</h2>
                <p className="project-meta">{location}. {spec}</p>
                <dl>{sections.map((section) => <div key={section.title}><dt>{section.title}</dt><dd>{section.text}</dd></div>)}</dl>
                <h3>Installed Hardware</h3>
                <CheckList items={hardware} />
                <Button href="/estimator" variant="outline" aria-label={`Quote a system similar to ${title}`}>Quote similar system</Button>
              </div>
            </article>
          )
        })}
      </div>
      <CtaBand />
      {enlarged && <Modal title={enlarged.title} onClose={() => setEnlarged(null)}><Photo name={enlarged.photo} slot={enlarged.slot} alt={enlarged.title} className="enlarged" eager /></Modal>}
    </>
  )
}
