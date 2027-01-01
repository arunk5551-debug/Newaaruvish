
import { useState } from 'react'
import { Phase03 } from './Phase03'
import { ArrowLeft, ArrowUpRight, Leaf } from 'lucide-react'
import './initiative.css'
import { tr } from './translations'

type Item = {
  name: string
  description: string
  image?: string
  note?: string
}

type Initiative = {
  id: string
  number: string
  name: string
  strapline: string
  intro: string
  image: string
  category: string
  items: Item[]
  highlights: string[]
}

const initiatives: Initiative[] = [
  {
    id: 'soil-to-soul',
    number: '01',
    name: 'Soil to Soul',
    category: 'Natural farming inputs',
    strapline: 'Nurturing the soil. Supporting a living farm ecosystem.',
    intro: 'AARUVISH Soil to Soul brings together natural-farming inputs and farm-based solutions. Explore the product range and send an enquiry for the product, pack size and quantity you need. Product-specific composition, directions and availability will be confirmed before an order is accepted.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=85',
    highlights: [
      'Soil-centred farming',
      'Farm-based inputs',
      'Product details confirmed on enquiry'
    ],
    items: [
      {
        name: 'फसल घुट्टी',
        description: 'A listed Soil to Soul farm-input product. Its exact composition, intended crop use and application guidance will be supplied only after the product specification is verified.',
        image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=900&q=80',
        note: 'Product profile to be verified'
      },
      {
        name: 'जैव रसायन – खट्टा',
        description: 'A liquid natural-farming product in the AARUVISH catalogue. Ingredient profile, batch details, storage and recommended use require confirmation against the actual product label.',
        image: 'https://images.unsplash.com/photo-1599685315640-8ec7f8c6b8c8?auto=format&fit=crop&w=900&q=80',
        note: 'Product profile to be verified'
      },
      {
        name: 'जैव रसायन – मीठा',
        description: 'A second liquid bio-input listing. The product name is retained as approved; no specific microbial, nutrient or crop-performance claim is made without supporting product data.',
        image: 'https://images.unsplash.com/photo-1523742815152-4b0a9d9a5c9f?auto=format&fit=crop&w=900&q=80',
        note: 'Product profile to be verified'
      },
      {
        name: 'अन्न द्रव रसायन',
        description: 'A liquid product listed for enquiry under Soil to Soul. Its ingredients, quality parameters, target use and handling instructions will be added after owner verification.',
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80',
        note: 'Product profile to be verified'
      },
      {
        name: 'छाछ द्रव रसायन',
        description: 'A buttermilk/chaach-named liquid product. Fermented buttermilk is discussed in natural-farming guidance, but this listing is not assumed to have the same formulation or use until verified.',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
        note: 'Product profile to be verified'
      },
      {
        name: 'ऊर्जा जल',
        description: 'A listed Soil to Soul product. The term is retained as supplied; composition, intended purpose and directions must be confirmed before publication as a technical claim.',
        image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=80',
        note: 'Product profile to be verified'
      },
      {
        name: 'भूमिसार (Dung-based organic manure)',
        description: 'A proposed catalogue name for dung-based organic manure. Final product name, maturity/quality information, pack unit and usage directions need owner approval.',
        image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=900&q=80',
        note: 'Proposed name — confirm before sale'
      },
      {
        name: 'WDC',
        description: 'WDC is retained exactly as supplied. Its full form, composition and intended agricultural use are not yet confirmed and will be displayed after clarification.',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
        note: 'Full form and profile required'
      }
    ]
  },
  {
    id: 'mushroom-mantra',
    number: '02',
    name: 'Mushroom Mantra',
    category: 'Mushroom products',
    strapline: 'Cultivating opportunities through mushrooms.',
    intro: 'Discover fresh, dried and value-added products made from the two approved mushroom types: Button and Oyster. Availability, pack size and storage information will be confirmed for each batch.',
    image: 'https://images.unsplash.com/photo-1504545102780-26774c1bb073?auto=format&fit=crop&w=1800&q=85',
    highlights: [
      'Button mushroom',
      'Oyster mushroom',
      'Fresh and value-added formats'
    ],
    items: [
      {
        name: 'Fresh Button Mushroom',
        description: 'Fresh button mushrooms, offered subject to harvest and batch availability.',
        image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Fresh Oyster Mushroom',
        description: 'Fresh oyster mushrooms, offered subject to harvest and batch availability.',
        image: 'https://images.unsplash.com/photo-1504545102780-26774c1bb073?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Dried Button Mushroom',
        description: 'Dried button mushrooms in a convenient shelf-stable format. Drying and storage specifications to be confirmed on the product label.',
        image: 'https://images.unsplash.com/photo-1603905179139-d6d3f7f2a9d4?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Dried Oyster Mushroom',
        description: 'Dried oyster mushrooms for cooking and food preparation. Pack details and batch availability by enquiry.',
        image: 'https://images.unsplash.com/photo-1504545102780-26774c1bb073?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Mushroom Powder',
        description: 'Mushroom powder prepared from approved mushroom varieties. Ingredients and processing details will be declared on the final label.',
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Mushroom Pickle',
        description: 'A mushroom-based value-added product. Recipe, allergens, net quantity and shelf-life details will be confirmed before sale.',
        image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Other Mushroom Value-added Products',
        description: 'Additional mushroom products may be introduced when a product batch and its specifications are approved.',
        image: 'https://images.unsplash.com/photo-1504545102780-26774c1bb073?auto=format&fit=crop&w=900&q=80'
      }
    ]
  },
  {
    id: 'harvest-to-heritage',
    number: '03',
    name: 'Harvest to Heritage',
    category: 'Dried foods and powders',
    strapline: 'Transforming harvests into convenient food forms.',
    intro: 'Harvest to Heritage presents dried vegetables, fruits, leaves and powders. Product listings are catalogue items; exact net quantity, ingredients, processing details and availability will be confirmed for each batch.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1800&q=85',
    highlights: [
      'Drying and value addition',
      'Vegetable and fruit products',
      'Batch-wise product information'
    ],
    items: [
      {
        name: 'Green Chilli Powder',
        description: 'Ground dried green chilli, with variety, ingredients and batch information confirmed on the product label.',
        image: 'https://images.unsplash.com/photo-1588252303782-cb80119abcd7?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Dried Green Chilli',
        description: 'Dried green chilli for culinary use. Grade, moisture specification and pack size to be confirmed.',
        image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Coriander Powder',
        description: 'Powdered dried coriander seed. Ingredient and batch details will be provided with the final pack.',
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Dried Coriander Leaves',
        description: 'Dried coriander leaves for food preparation. Leaf quality and pack size by enquiry.',
        image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Onion Powder',
        description: 'Powdered dried onion for culinary use. Ingredient and batch details to be confirmed.',
        image: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Dried Onion Flakes',
        description: 'Dried onion flakes for cooking and food preparation.',
        image: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Garlic Powder',
        description: 'Powdered dried garlic. Product specifications and pack size by enquiry.',
        image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Dried Garlic Flakes',
        description: 'Dried garlic flakes for culinary use.',
        image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Amla Powder',
        description: 'Powdered dried amla. Ingredient, processing and label details to be confirmed.',
        image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f6?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Dried Amla',
        description: 'Dried amla pieces for food preparation. Form and pack details by enquiry.',
        image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f6?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Moringa Powder',
        description: 'Powdered dried moringa leaves. Ingredient and batch information will be stated on the label.',
        image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Mushroom Powder',
        description: 'Powdered dried mushroom from the approved Button or Oyster range.',
        image: 'https://images.unsplash.com/photo-1504545102780-26774c1bb073?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Other Dried Vegetable and Fruit Products',
        description: 'Seasonal dried produce may be added after product and label details are approved.',
        image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80'
      }
    ]
  },
  {
    id: 'wisdom-to-wings',
    number: '04',
    name: 'Wisdom to Wings',
    category: 'Coaching and guidance programmes',
    strapline: 'Knowledge, confidence and opportunities.',
    intro: 'Wisdom to Wings offers coaching, entrance-exam preparation and academic/career guidance. Programme enquiries and registrations are handled directly; this is not an online learning platform or study-material portal.',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1800&q=85',
    highlights: [
      'After Class 10',
      'After Class 12',
      'Hybrid learning and direct guidance'
    ],
    items: [
      {
        name: 'Class 11 – Physics Coaching',
        description: 'Physics coaching aligned with the relevant school curriculum. Batch schedule and fee confirmed by enquiry.',
        image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Class 11 – Academic Guidance',
        description: 'Academic planning and subject guidance for Class 11 students.',
        image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Class 12 – Physics Coaching',
        description: 'Physics coaching and academic support for Class 12 students.',
        image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Class 12 – Academic Guidance',
        description: 'Academic planning and guidance for Class 12 students.',
        image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Foundation and Career Guidance',
        description: 'Foundational academic support and career direction after Class 10.',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'ICAR UG Entrance Preparation (CUET ICAR UG)',
        description: 'Preparation and guidance for students targeting eligible ICAR undergraduate programmes.',
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'UPCATET Entrance Preparation',
        description: 'Entrance preparation and application guidance for UPCATET aspirants.',
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Food Technology Guidance',
        description: 'Academic and admission guidance related to food technology pathways.',
        image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Dairy Technology Guidance',
        description: 'Academic and admission guidance related to dairy technology pathways.',
        image: 'https://images.unsplash.com/photo-1528498033373-3c6c08e93d79?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Agricultural and Allied Career Guidance',
        description: 'Guidance on agricultural and allied education and career pathways.',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Higher Education and Admission Guidance',
        description: 'Support to understand higher-education options and admission processes.',
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80'
      }
    ]
  },
  {
    id: 'earth-to-essence',
    number: '05',
    name: 'Earth to Essence',
    category: 'Agricultural produce and food formulations',
    strapline: 'From agricultural produce to everyday nourishment.',
    intro: 'Earth to Essence brings together agricultural produce, grains, flours and food formulations. Crop origin, grade, processing, net quantity and availability are confirmed product-wise before purchase.',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1800&q=85',
    highlights: [
      'Agricultural produce',
      'Grains and flours',
      'Panchratan Atta and food formulations'
    ],
    items: [
      {
        name: 'Violet Potato',
        description: 'Violet-fleshed potato produce, offered according to seasonal harvest and grade availability.',
        image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Organic Wheat',
        description: 'Wheat produce. Organic certification status and applicable documentation must be confirmed for the specific lot before any organic claim is displayed.',
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Maize (Corn)',
        description: 'Maize produce, subject to harvest, grade and stock availability.',
        image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Paddy / Rice',
        description: 'Paddy or rice produce. Variety, milling status and grade to be confirmed by lot.',
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Other Agricultural Produce',
        description: 'Seasonal agricultural produce may be listed when availability and quality details are confirmed.',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Panchratan Atta',
        description: 'A multi-grain flour blend using the approved composition: wheat 45–50%, maize 15–20%, black gram/black chana 10–15%, pea 10–15% and bajra 10–15%. Exact formulation within these ranges to be declared on pack.',
        image: 'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Wheat Flour',
        description: 'Wheat flour with grain source, milling details and net quantity stated on the product pack.',
        image: 'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Maize Flour',
        description: 'Maize flour for food preparation. Grain and milling details to be confirmed.',
        image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Other Grain Flours',
        description: 'Additional grain flours may be added with ingredient and allergen details.',
        image: 'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Mixed Grain and Food Formulations',
        description: 'Other blended grain and food formulations will be listed with full ingredient declarations and product specifications.',
        image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80'
      }
    ]
  }
]

export function getInitiative(id: string) {
  return initiatives.find((item) => item.id === id)
}

export function InitiativePage({
  id,
  onBack,
  hindi,
  onToggleLanguage
}: {
  id: string
  onBack: () => void
  hindi: boolean
  onToggleLanguage: () => void
}) {
  const initiative = getInitiative(id)
  const [selectedItem, setSelectedItem] = useState('')

  if (!initiative) {
    return (
      <main className="initiative-page">
        <div className="initiative-back-wrap">
          <button className="text-link" onClick={onBack}>
            <ArrowLeft size={16} /> {tr('Back to AARUVISH', hindi)}
          </button>
          <h1>{tr('Initiative not found', hindi)}</h1>
        </div>
      </main>
    )
  }

  return (
    <main className="initiative-page">
      <div className="initiative-topbar">
        <button className="initiative-back" onClick={onBack}>
          <ArrowLeft size={16} /> {tr('AARUVISH Home', hindi)}
        </button>
        <a className="initiative-topbrand" href="#home">
          AARUVISH<span>.</span>
        </a>
        <button className="initiative-language" onClick={onToggleLanguage}>
          {hindi ? 'English' : 'हिन्दी'}
        </button>
        <span className="initiative-toplabel">
          {hindi ? 'पहल' : 'INITIATIVE'} {initiative.number} / 05
        </span>
      </div>

      <section
        className="initiative-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(10,35,22,.82),rgba(10,35,22,.25)),url('${initiative.image}')`
        }}
      >
        <div className="initiative-hero-copy">
          <p className="initiative-kicker">
            AARUVISH · {tr(initiative.category, hindi)}
          </p>
          <h1>
            {tr(initiative.name, hindi)}<span>.</span>
          </h1>
          <p>{tr(initiative.strapline, hindi)}</p>
          <a className="initiative-hero-cta" href="#initiative-catalogue">
            {hindi ? 'देखें ' : 'Explore '}
            {hindi
              ? initiative.id === 'wisdom-to-wings' ? 'कार्यक्रम' : 'उत्पाद'
              : initiative.id === 'wisdom-to-wings' ? 'programmes' : 'products'}
            <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="initiative-hero-index">
          {initiative.number} <i /> 05
        </div>
      </section>

      <section className="initiative-intro">
        <div>
          <p className="initiative-kicker">{tr('OUR APPROACH', hindi)}</p>
          <h2>
            {hindi ? 'उद्देश्य से जुड़े।' : 'Rooted in purpose.'}
            <br />
            <em>
              {hindi ? 'संभावनाओं के लिए तैयार।' : 'Designed for possibility.'}
            </em>
          </h2>
        </div>
        <div>
          <p>{tr(initiative.intro, hindi)}</p>
          <div className="initiative-highlights">
            {initiative.highlights.map((highlight) => (
              <span key={highlight}>
                <Leaf size={14} />
                {tr(highlight, hindi)}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="initiative-catalogue" id="initiative-catalogue">
        <div className="initiative-section-head">
          <div>
            <p className="initiative-kicker">
              {initiative.number} / CATALOGUE
            </p>
            <h2>
              {tr(
                initiative.id === 'wisdom-to-wings'
                  ? 'Explore our programmes'
                  : 'Explore the range',
                hindi
              )}
            </h2>
          </div>
          <p>
            {tr(
              initiative.id === 'wisdom-to-wings'
                ? 'Choose a programme to enquire about eligibility, batch and registration.'
                : 'Select an item to request current availability, pack size and a confirmed quotation.',
              hindi
            )}
          </p>
        </div>

        <div className="initiative-product-grid">
          {initiative.items.map((item, index) => (
            <article className="initiative-product" key={item.name}>
              <div className="initiative-product-image">
                <img
                  src={item.image || initiative.image}
                  alt={item.name}
                  loading="lazy"
                />
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>

              <div className="initiative-product-body">
                <div className="initiative-product-title">
                  <h3>{tr(item.name, hindi)}</h3>
                  {item.note && <small>{tr(item.note, hindi)}</small>}
                </div>

                <p>{tr(item.description, hindi)}</p>

                <button
                  className="initiative-enquire-link"
                  onClick={() => {
                    setSelectedItem(item.name)
                    document
                      .getElementById('product-enquiry')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  {hindi
                    ? 'इस बारे में पूछताछ करें: '
                    : 'Enquire about this '}
                  {hindi
                    ? initiative.id === 'wisdom-to-wings' ? 'कार्यक्रम' : 'उत्पाद'
                    : initiative.id === 'wisdom-to-wings' ? 'programme' : 'product'}
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Phase03
        key={`${initiative.id}-${selectedItem}`}
        initiativeId={initiative.id}
        initiativeName={initiative.name}
        items={initiative.items.map((item) => ({
          name: item.name,
          description: item.description
        }))}
        hindi={hindi}
        initialItem={selectedItem}
      />

      {initiative.id === 'soil-to-soul' && (
        <section className="initiative-references">
          <p className="initiative-kicker">
            {tr('BACKGROUND READING', hindi)}
          </p>
          <h2>{tr('Natural farming context', hindi)}</h2>
          <p>
            {hindi
              ? 'प्राकृतिक खेती संबंधी सार्वजनिक मार्गदर्शन में बीजामृत और जीवामृत जैसे खेत-आधारित जैविक इनपुट के साथ मल्चिंग, मिट्टी को ढकने और वनस्पति-आधारित पौध संरक्षण विधियों का वर्णन मिलता है। ये संदर्भ पहल की पृष्ठभूमि बताते हैं; इनसे AARUVISH ब्रांड के उत्पादों की संरचना या प्रभावशीलता प्रमाणित नहीं होती।'
              : 'Public natural-farming guidance describes farm-based biological inputs such as Beejamrit and Jeevamrit, alongside mulching, soil cover and botanical plant-protection practices. These references provide context for the initiative; they do not establish the composition or performance of AARUVISH-branded products.'}
          </p>

          <div className="initiative-reference-links">
            <a
              href="https://www.niti.gov.in/sites/default/files/2026-03/Training-Manual-English.pdf"
              target="_blank"
              rel="noreferrer"
            >
              {hindi
                ? 'नीति आयोग · प्राकृतिक खेती प्रशिक्षण टूलकिट'
                : 'NITI Aayog · Natural Farming Training Toolkit'}
              <ArrowUpRight size={14} />
            </a>

            <a
              href="https://www.manage.gov.in/nf/resextn/publications/NF%20compendium.pdf"
              target="_blank"
              rel="noreferrer"
            >
              {hindi
                ? 'MANAGE · प्राकृतिक खेती अनुसंधान संग्रह'
                : 'MANAGE · Natural Farming Research Compendium'}
              <ArrowUpRight size={14} />
            </a>

            <a
              href="https://icar.gov.in/sites/default/files/2025-12/August_2025%20Indian%20Farming.pdf"
              target="_blank"
              rel="noreferrer"
            >
              {hindi
                ? 'ICAR · प्राकृतिक खेती की उत्पादन तकनीकें'
                : 'ICAR · Production Techniques in Natural Farming'}
              <ArrowUpRight size={14} />
            </a>
          </div>
        </section>
      )}

      <footer className="initiative-footer">
        <span>
          AARUVISH<span>.</span> · From Soil to Skills, From Learning to Livelihoods.
        </span>
        <button onClick={onBack}>
          {tr('Back to homepage', hindi)} <ArrowUpRight size={14} />
        </button>
      </footer>
    </main>
  )
}
