import { sitePath } from '../lib/paths.js'

const asset = (name) => sitePath(`media/loadoutize-cards/${name}`)

const cards = [
  {
    title: "vyrl's Why this VEL 46 loadout is quietly top tier in MW4",
    creator: 'V',
    rating: 'S',
    weapon: 'VEL 46',
    category: 'SMG',
    style: 'Balanced',
    tone: 'balanced',
    image: 'vel46.png',
    attachments: ['attachment-barrel-a.png', 'attachment-underbarrel-a.png', 'attachment-ammo-a.png', 'attachment-grip-a.png', 'empty-slot.svg'],
  },
  {
    title: "blaay's This ISO Nightshade class just feels RIGHT in MW4",
    creator: 'B',
    avatar: 'avatar.jpg',
    rating: 'S+',
    weapon: 'ISO NIGHTSHADE',
    category: 'SMG',
    style: 'Balanced',
    tone: 'balanced',
    image: 'iso-nightshade.png',
    attachments: ['attachment-barrel-b.png', 'attachment-stock-b.png', 'attachment-grip-b.png', 'attachment-laser-b.png', 'attachment-grip-a.png', 'empty-slot.svg'],
  },
  {
    title: "blaay's The Hyeon Burst build I keep coming back to in MW4",
    creator: 'B',
    avatar: 'avatar.jpg',
    rating: 'S+',
    weapon: 'HYEON BURST',
    category: 'AR',
    style: 'Balanced',
    tone: 'balanced',
    image: 'hyeon-burst.png',
    attachments: ['attachment-barrel-c.png', 'attachment-muzzle-c.png', 'attachment-mag-c.png', 'attachment-ammo-a.png', 'attachment-grip-a.png', 'empty-slot.svg'],
  },
  {
    title: "aimbr's No Apex, still one-shot: the KG-7 Vulcan sniper",
    creator: 'A',
    rating: 'S',
    weapon: 'KG-7 VULCAN',
    category: 'SR',
    style: 'Quick Scope',
    tone: 'quick-scope',
    image: 'kg7-vulcan.png',
    attachments: ['attachment-barrel-d.png', 'attachment-scope-d.png', 'attachment-rail-d.png', 'attachment-mag-d.png', 'attachment-stock-d.png'],
  },
]

function LoadoutCard({ card, decorative = false }) {
  return <article className={`loadout-preview-card loadout-preview-card--${card.tone}`} aria-hidden={decorative || undefined}>
    <header className="loadout-preview-card__header">
      <div className="loadout-preview-card__rating" aria-label={`${card.rating} rating`}>
        <img src={asset('rating.svg')} alt="" />
        <span>{card.rating}</span>
      </div>
      <h4>{card.title}</h4>
      <div className="loadout-preview-card__avatar" aria-label={`Creator ${card.creator}`}>
        {card.avatar ? <img src={asset(card.avatar)} alt="" /> : card.creator}
      </div>
    </header>
    <div className="loadout-preview-card__weapon">
      <img src={asset(card.image)} alt={`${card.weapon} weapon preview`} loading="lazy" />
    </div>
    <div className="loadout-preview-card__details">
      <span className="loadout-preview-card__category">{card.category}</span>
      <span className="loadout-preview-card__name">{card.weapon}</span>
      <span className="loadout-preview-card__style">{card.style}</span>
    </div>
    <div className="loadout-preview-card__attachments" aria-label={`${card.attachments.length} attachment slots`}>
      {card.attachments.map((attachment, index) => <div className="loadout-preview-card__attachment" key={`${attachment}-${index}`}>
        <img src={asset(attachment)} alt="" loading="lazy" />
      </div>)}
    </div>
  </article>
}

export default function LoadoutCardShowcase() {
  return <div className="loadout-card-feature">
    <div className="loadout-card-feature__stage" role="group" aria-label="Four example Loadoutize cards">
      <div className="loadout-card-feature__wall">
        <div className="loadout-card-feature__track">
          {cards.map((card) => <div className="loadout-card-feature__column" key={card.weapon}>
            {Array.from({ length: 5 }, (_, row) => <LoadoutCard key={`${card.weapon}-${row}`} card={card} decorative={row !== 2} />)}
          </div>)}
        </div>
      </div>
      <div className="loadout-card-feature__veil" aria-hidden="true" />
      <div className="loadout-card-feature__copy">
        <h3>A build you can recognize before opening it</h3>
        <p>I extracted game files and reconstructed the weapon previews so each card could show a recognizable loadout. The weapon render, attachment slots, rating, and creator context make the build useful at a glance</p>
      </div>
    </div>
  </div>
}
