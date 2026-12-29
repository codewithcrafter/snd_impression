/**
 * SND IMPRESSIONS — Demonstration Product Catalogue Data
 * --------------------------------------------------------------------------
 * NOTE: These are demonstration categories and products only.
 * Structure is designed to mirror a future PHP/MySQL JSON API response
 * so the frontend can be connected without UI changes.
 */

window.SND_PRODUCTS = [
  {
    id: 'SND-101',
    slug: 'customised-executive-notebooks',
    name: 'Customised Executive Notebooks',
    category: 'Corporate Gifts',
    subcategory: 'Notebooks & Diaries',
    shortDescription: 'Hardcover PU leather and textured fabric notebooks with custom logo debossing or foil stamping.',
    fullDescription: 'Designed for executive meetings, onboarding kits, and corporate conferences. Available in A5 and B5 formats with ribbon bookmarks, elastic closures, and custom-printed inner pages.',
    images: [
      'assets/images/products/notebook-bottle-set.png',
      'assets/images/services/gifting.png'
    ],
    specifications: {
      Format: 'A5 / B5 (Configurable)',
      Cover: 'PU Leather / Linen / Hardbound',
      Paper: '80–100 GSM Cream or White',
      Binding: 'Thread-sewn Lay-flat'
    },
    customisationOptions: ['Blind Debossing', 'Gold/Silver Foil Stamping', 'UV Printing', 'Custom Insert Pages'],
    featured: true
  },
  {
    id: 'SND-102',
    slug: 'corporate-diaries',
    name: 'Corporate Diaries',
    category: 'Printing',
    subcategory: 'Diaries & Planners',
    shortDescription: 'Annual and undated corporate planners tailored with brand colours, inserts, and custom covers.',
    fullDescription: 'Comprehensive corporate diaries crafted for year-end gifting and executive planning. Includes options for monthly tabs, company introduction pages, and custom packaging sleeves.',
    images: [
      'assets/images/services/printing.png',
      'assets/images/products/notebook-bottle-set.png'
    ],
    specifications: {
      Format: 'A5 / Executive',
      Layout: 'Dated / Undated / Day-per-page',
      Cover: 'Textured Leatherette',
      Finish: 'Matte / Soft-touch'
    },
    customisationOptions: ['Logo Embossing', 'Custom Title Page', 'Belly Band Sleeve', 'Pen Loop'],
    featured: true
  },
  {
    id: 'SND-103',
    slug: 'premium-metal-pens',
    name: 'Premium Metal Pens',
    category: 'Corporate Gifts',
    subcategory: 'Writing Instruments',
    shortDescription: 'Weighted metal ballpoint and rollerball pens with precision laser engraving.',
    fullDescription: 'Sleek corporate writing instruments engineered for everyday executive use. Available in matte navy, brushed steel, and satin black finishes with individual or gift-box presentation.',
    images: [
      'assets/images/hero/hero-collection.png',
      'assets/images/services/gifting.png'
    ],
    specifications: {
      Material: 'Brass / Anodised Aluminium',
      Mechanism: 'Twist / Click / Capped Rollerball',
      Ink: 'Blue / Black Refillable',
      Packaging: 'Velvet Pouch or Rigid Box'
    },
    customisationOptions: ['Laser Engraving', 'Pad Printing', 'Custom Box Branding'],
    featured: true
  },
  {
    id: 'SND-104',
    slug: 'branded-insulated-bottles',
    name: 'Branded Insulated Bottles',
    category: 'Merchandise',
    subcategory: 'Drinkware',
    shortDescription: 'Double-wall stainless steel vacuum flasks with durable laser-etched or screen-printed branding.',
    fullDescription: 'Practical, reusable corporate drinkware suited for employee kits, wellness drives, and client gifting. Engineered to maintain beverage temperatures for extended hours.',
    images: [
      'assets/images/products/notebook-bottle-set.png',
      'assets/images/services/merchandising.png'
    ],
    specifications: {
      Capacity: '500 ml / 750 ml / 1000 ml',
      Material: '304 Food-Grade Stainless Steel',
      Finish: 'Matte Powder Coat',
      Insulation: 'Double-Wall Vacuum'
    },
    customisationOptions: ['360° UV Print', 'Laser Engraving', 'Screen Printing', 'Individual Gift Box'],
    featured: true
  },
  {
    id: 'SND-105',
    slug: 'corporate-gift-hampers',
    name: 'Corporate Gift Hampers',
    category: 'Gift Hampers',
    subcategory: 'Curated Boxes',
    shortDescription: 'Curated multi-item gift boxes with custom foam inserts, ribboning, and personalised welcome cards.',
    fullDescription: 'Thoughtfully assembled corporate hampers combining stationery, drinkware, tech accessories, and festive treats inside custom-engineered rigid boxes.',
    images: [
      'assets/images/services/gifting.png',
      'assets/images/hero/hero-collection.png'
    ],
    specifications: {
      BoxType: 'Magnetic Rigid Box / Drawer Box',
      Insert: 'Die-cut EVA Foam / Velvet',
      Contents: 'Configurable 3-to-6 Item Sets',
      Finish: 'Matte Lamination + Spot UV'
    },
    customisationOptions: ['Full Box Branding', 'Custom Foam Cutout', 'Personalised Message Card'],
    featured: true
  },
  {
    id: 'SND-106',
    slug: 'employee-welcome-kits',
    name: 'Employee Welcome Kits',
    category: 'Gift Hampers',
    subcategory: 'Onboarding Kits',
    shortDescription: 'Complete onboarding kits featuring notebooks, bottles, pens, ID lanyards, and branded apparel.',
    fullDescription: 'Create a memorable first day for new hires with cohesive, brand-aligned welcome kits packed in custom-printed mailer or magnetic boxes.',
    images: [
      'assets/images/services/gifting.png',
      'assets/images/services/merchandising.png'
    ],
    specifications: {
      KitSize: '4-Piece to 7-Piece Configurations',
      Packaging: 'Custom Printed Onboarding Box',
      Items: 'Notebook, Pen, Bottle, Tee/Tote',
      Branding: 'Consistent Multi-Item Identity'
    },
    customisationOptions: ['Welcome Letter Print', 'Individual Name Tagging', 'Custom Kit Curation'],
    featured: true
  },
  {
    id: 'SND-107',
    slug: 'customised-t-shirts',
    name: 'Customised T-Shirts & Polos',
    category: 'Merchandise',
    subcategory: 'Branded Apparel',
    shortDescription: 'Combed cotton polo shirts and round-neck tees with embroidery or high-definition printing.',
    fullDescription: 'Comfortable, durable corporate apparel designed for team offsites, product launches, trade shows, and everyday brand representation.',
    images: [
      'assets/images/services/merchandising.png'
    ],
    specifications: {
      Fabric: '180–240 GSM Combed Cotton / Piqué',
      Sizes: 'XS to 3XL',
      Style: 'Polo Collar / Round Neck',
      BrandingArea: 'Chest, Sleeve, Back'
    },
    customisationOptions: ['Computerised Embroidery', 'DTF / Screen Printing', 'Custom Neck Label'],
    featured: false
  },
  {
    id: 'SND-108',
    slug: 'branded-corporate-bags',
    name: 'Branded Corporate Bags',
    category: 'Merchandise',
    subcategory: 'Bags & Totes',
    shortDescription: 'Laptop backpacks, conference totes, and canvas bags customised with your corporate identity.',
    fullDescription: 'Functional carry solutions ranging from padded executive laptop backpacks to eco-conscious canvas conference totes.',
    images: [
      'assets/images/services/merchandising.png'
    ],
    specifications: {
      Material: 'Polyester / Canvas / Vegan Leather',
      Compatibility: 'Up to 15.6" Laptops',
      Compartments: 'Multi-pocket Organiser',
      Branding: 'Metal Badge / Embroidery / Print'
    },
    customisationOptions: ['Woven Patch', 'Embroidery', 'Screen Print', 'Metal Logo Plate'],
    featured: false
  },
  {
    id: 'SND-109',
    slug: 'business-stationery-suite',
    name: 'Business Stationery Suite',
    category: 'Printing',
    subcategory: 'Office Stationery',
    shortDescription: 'Coordinated business cards, letterheads, envelopes, and presentation folders.',
    fullDescription: 'Precision-printed corporate stationery that reinforces brand credibility across every client touchpoint.',
    images: [
      'assets/images/services/printing.png'
    ],
    specifications: {
      Cards: '350–400 GSM Matte / Textured',
      Letterheads: '100–120 GSM Bond Paper',
      Folders: '300 GSM with Die-cut Pocket',
      Print: 'Offset & Digital'
    },
    customisationOptions: ['Spot UV', 'Foil Stamping', 'Embossing', 'Die-cut Shapes'],
    featured: false
  },
  {
    id: 'SND-110',
    slug: 'brochures-and-catalogues',
    name: 'Brochures & Catalogues',
    category: 'Printing',
    subcategory: 'Marketing Collaterals',
    shortDescription: 'Multi-page corporate profiles, product catalogues, and tri-fold brochures.',
    fullDescription: 'High-resolution offset and digital printing for corporate profiles, annual reports, and product lookbooks.',
    images: [
      'assets/images/services/printing.png'
    ],
    specifications: {
      Binding: 'Saddle-stitch / Perfect Bound / Wire-O',
      Paper: '130–300 GSM Art Paper',
      Finish: 'Matte / Gloss / Velvet Lamination',
      Orientation: 'Portrait / Landscape / Square'
    },
    customisationOptions: ['Custom Sizing', 'Spot UV Cover', 'Metallic Ink'],
    featured: false
  },
  {
    id: 'SND-111',
    slug: 'promotional-merchandise',
    name: 'Promotional Merchandise',
    category: 'Promotional Products',
    subcategory: 'Event & Desk Items',
    shortDescription: 'Branded desk organisers, keychains, lanyards, caps, and event giveaways.',
    fullDescription: 'Versatile promotional products designed for high brand recall at exhibitions, seminars, and corporate campaigns.',
    images: [
      'assets/images/services/branding.png',
      'assets/images/services/merchandising.png'
    ],
    specifications: {
      Range: 'Deskware, Tech, Drinkware, Accessories',
      Branding: 'Pad Print / UV / Laser / Sublimation',
      Packing: 'Bulk or Individual Polybag/Box'
    },
    customisationOptions: ['Full-Colour Logo Print', 'Custom Pantone Matching'],
    featured: false
  },
  {
    id: 'SND-112',
    slug: 'premium-custom-packaging',
    name: 'Premium Custom Packaging',
    category: 'Promotional Products',
    subcategory: 'Packaging',
    shortDescription: 'Bespoke rigid boxes, folding cartons, and branded paper carry bags.',
    fullDescription: 'Structural and graphic packaging solutions engineered to elevate unboxing experiences for corporate gifts and retail products.',
    images: [
      'assets/images/services/branding.png',
      'assets/images/services/gifting.png'
    ],
    specifications: {
      Board: '1200–1500 GSM Kappa Board / SBS',
      Closure: 'Magnetic / Telescopic / Sleeve',
      Finish: 'Matte / Textured / Foil',
      Inserts: 'EVA Foam / Paperboard'
    },
    customisationOptions: ['Custom Dimensions', 'Foil & Emboss', 'Inside Lid Printing'],
    featured: false
  }
];
