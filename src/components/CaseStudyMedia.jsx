import { sitePath } from '../lib/paths.js'

export default function CaseStudyMedia({ image, alt = '', prompt, hero = false }) {
  const placeholder = !image

  return <figure className={hero ? 'case-study-hero-image case-study-media' : 'case-study-draft-media case-study-media'}>
    <img src={image || sitePath('media/case-study-placeholder.svg')} alt={placeholder ? '' : alt} loading={hero ? 'eager' : 'lazy'} />
    {placeholder && <figcaption><span>Image placeholder</span>{prompt}</figcaption>}
  </figure>
}
