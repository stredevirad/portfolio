import { useRef } from 'react';
import { merged, mergedCount, projectCount, prUrl } from '../content/opensource';
import { useGsap } from '../lib/hooks';
import { revealIn } from '../lib/anim';
import { usePrefs } from '../lib/prefs';

export function OpenSource() {
  const ref = useRef<HTMLElement>(null);
  const prefs = usePrefs();

  useGsap(ref, (late) => revealIn(ref.current, late), [prefs.motion, prefs.recruiter], { defer: true });

  return (
    <section className="section" id="open-source" ref={ref} aria-labelledby="oss-title">
      <div className="wrap">
        <div className="section__head section__head--split">
          <div style={{ display: 'grid', gap: 'var(--space-m)' }}>
            <p className="eyebrow" data-reveal>
              03 — Open source
            </p>
            <h2 className="h-section" id="oss-title" data-split data-vel>
              Fixes that got merged.
            </h2>
          </div>
          <p className="lede" data-reveal>
            {mergedCount} pull requests merged into {projectCount} open-source projects, with more in review.
          </p>
        </div>
        <ul className="oss" role="list">
          {merged.map((p) => (
            <li className="oss-item" key={p.repo} data-reveal>
              <div className="oss-item__head">
                <h3>{p.name}</h3>
                <p className="oss-item__about">{p.about}</p>
              </div>
              <ul>
                {p.prs.map((pr) => (
                  <li key={pr.n}>
                    {pr.text}
                    {'\u00A0'}
                    <a className="link" href={prUrl(p.repo, pr.n)} target="_blank" rel="noopener noreferrer" data-cursor="open">
                      #{pr.n}
                      <span className="visually-hidden"> in {p.name} (opens GitHub)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="oss__note" data-reveal>
          Also reported:{' '}
          <a className="link" href="https://github.com/astropy/astropy/issues/21065" target="_blank" rel="noopener noreferrer" data-cursor="open">
            a bug
          </a>{' '}
          in an Astropy release candidate that stopped tables with 8-bit integers from being saved. A core developer fixed it in 8 days.
          Credited as the reporter of two CVE Binary Tool security advisories:{' '}
          <a className="link" href="https://github.com/ossf/cve-bin-tool/security/advisories/GHSA-qxfc-c6mj-crpq" target="_blank" rel="noopener noreferrer" data-cursor="open">
            signature check
          </a>{' '}
          (moderate) and{' '}
          <a className="link" href="https://github.com/ossf/cve-bin-tool/security/advisories/GHSA-pxpm-x4x2-62h8" target="_blank" rel="noopener noreferrer" data-cursor="open">
            VEX filename
          </a>{' '}
          (low).
        </p>
      </div>
    </section>
  );
}
