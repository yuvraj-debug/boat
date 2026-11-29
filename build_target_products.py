import json
import re
import random

with open('target_real_products.json', encoding='utf-8') as f:
    raw_products = json.load(f)

# Category ID mapping
CAT_MAP = {
    19: {
        'name': 'Smart Watches',
        'type': 'Smart Watch',
        'default_price': 1499,
        'default_mrp': 3999,
        'features': [
            '1.83" HD High-Resolution Color Touch Display',
            'Advanced Bluetooth Calling with In-Built Mic & Speaker',
            '24/7 Heart Rate, SpO2 & Sleep Stage Monitoring',
            'IP68 Water, Sweat & Dust Resistance Rating'
        ],
        'specs': 'Up to 7 Days Battery Life'
    },
    32: {
        'name': 'True Wireless Earbuds',
        'type': 'Wireless Earbuds',
        'default_price': 899,
        'default_mrp': 2499,
        'features': [
            'Environmental Noise Cancellation (ENC) with Quad Microphones',
            '13mm Dynamic Bass Drivers for Hi-Fi Acoustic Sound',
            'Ultra-Low Latency Gaming Mode for Lag-Free Audio',
            'Type-C Fast Charging with Instant Auto-Pairing'
        ],
        'specs': 'Up to 45 Hours Playback'
    },
    13: {
        'name': 'Wireless Neckbands',
        'type': 'Neckband Earphone',
        'default_price': 699,
        'default_mrp': 1999,
        'features': [
            'Target Super Bass Acoustic Tuning with 12mm Drivers',
            'Magnetic Earbuds with Instant Auto-Pause / Play',
            'Ergonomic Lightweight Silicone Neckband Design',
            'Turbo ASAP Charge: 10 Mins Charge = 10 Hours Playtime'
        ],
        'specs': 'Up to 50 Hours Playback'
    },
    10: {
        'name': 'Wireless Speakers',
        'type': 'Bluetooth Speaker',
        'default_price': 999,
        'default_mrp': 2999,
        'features': [
            'Deep Punchy Bass with Dual Passive Radiators',
            'Dynamic Multi-Color RGB Party Light Rings',
            'TWS Dual Speaker Stereo Pairing Support',
            'IPX6 Splashproof & Rugged Shock-Resistant Body'
        ],
        'specs': 'Up to 12 Hours Playtime'
    },
    11: {
        'name': 'Chargers & Adapters',
        'type': 'Fast Charger',
        'default_price': 449,
        'default_mrp': 1299,
        'features': [
            'Smart IC Over-Voltage & Short-Circuit Multi-Layer Protection',
            'Quick Charge 3.0 & USB-C Power Delivery (PD) Compatible',
            'Universal Compatibility with iOS, Android & Tablets',
            'Fire-Retardant Heavy-Duty Polycarbonate Housing'
        ],
        'specs': 'Up to 65W Fast Output'
    },
    20: {
        'name': 'USB Cables',
        'type': 'Charging Cable',
        'default_price': 199,
        'default_mrp': 699,
        'features': [
            'Durable High-Density Nylon Braided Exterior (10,000+ Bend Life)',
            '6A Super Fast Charging & High Speed 480Mbps Data Transfer',
            'Zinc Alloy Connector Shells with Reinforced Stress Relief',
            'Tangle-Free Flexible Cable with Velcro Organizer Strap'
        ],
        'specs': '480 Mbps Data Speed'
    },
    18: {
        'name': 'Power Banks',
        'type': 'Power Bank',
        'default_price': 999,
        'default_mrp': 2499,
        'features': [
            'High-Density Lithium Polymer Battery Cell Construction',
            '22.5W Two-Way Fast Charge with Dual USB-A & Type-C PD Ports',
            'Digital LED Battery Percentage Status Display',
            '12-Layer Smart Circuit Protection against Overheating'
        ],
        'specs': '10,000mAh / 20,000mAh Capacity'
    },
    35: {
        'name': 'Smart Batteries',
        'type': 'Mobile Battery',
        'default_price': 499,
        'default_mrp': 1199,
        'features': [
            'Grade-A Lithium-Ion Cells with Extended Cycle Lifespan',
            'Precise PCB Protection Board against Overcharge & Overdischarge',
            'Zero Memory Effect with Fast Current Retention',
            'Original Equipment Manufacturer (OEM) Fit & Compatibility'
        ],
        'specs': 'Original OEM Capacity'
    },
    27: {
        'name': 'Car Accessories',
        'type': 'Car Stand & Mount',
        'default_price': 349,
        'default_mrp': 999,
        'features': [
            '360-Degree Omnidirectional Ball Joint Rotation',
            'Industrial-Strength Neodymium Magnetic Grip or One-Touch Clamp',
            'Shock-Absorbing Silicone Cushioning for Bumpy Roads',
            'Quick Dashboard, Windshield or AC Vent Mounting'
        ],
        'specs': '360° Universal Angle'
    },
    26: {
        'name': 'Car Accessories',
        'type': 'Car Charger',
        'default_price': 399,
        'default_mrp': 1199,
        'features': [
            'Dual Port Rapid Charging (QC 3.0 + Type-C PD 30W)',
            'Full Metallic Aluminum Alloy Body with Soft LED Ambient Ring',
            'Intelligent Voltage Detection for 12V-24V Vehicle Sockets',
            'Surge & Temperature Multi-Protection Security'
        ],
        'specs': 'Up to 48W Dual Output'
    },
    12: {
        'name': 'Wired Earphones',
        'type': 'Wired Headphone',
        'default_price': 249,
        'default_mrp': 699,
        'features': [
            '10mm Dynamic Sound Drivers for Crystal-Clear Vocals',
            'In-Line HD Microphone with Call & Track Control Button',
            'Gold-Plated 3.5mm Anti-Corrosion Audio Jack',
            'Tangle-Resistant Durable TPE Cable Coating'
        ],
        'specs': 'Hi-Fi 3.5mm Audio'
    },
    28: {
        'name': 'Wireless Headphones',
        'type': 'Over-Ear Headphones',
        'default_price': 1299,
        'default_mrp': 3499,
        'features': [
            '40mm Large Aperture Neodymium Drivers for Thumping Bass',
            'Plush Memory Foam Ear Cushions for All-Day Listening Comfort',
            'Dual Mode: Bluetooth 5.2 Wireless or 3.5mm AUX Wired Input',
            'Foldable Space-Saving Swivel Design for Travel'
        ],
        'specs': 'Up to 30 Hours Playtime'
    }
}

COLOR_VARIANTS = [
    {"name": "Midnight Black", "code": "#111111"},
    {"name": "Gunmetal Grey", "code": "#4B5563"},
    {"name": "Cobalt Blue", "code": "#1E40AF"},
    {"name": "Arctic White", "code": "#F3F4F6"},
    {"name": "Rose Gold", "code": "#E0A899"},
    {"name": "Emerald Green", "code": "#047857"}
]

def clean_title(name, model, cat_info):
    name = (name or '').strip()
    model = (model or '').strip()
    
    # Remove repetitive words like "Wireless Earbuds", "Wireless Neckband", "CHARGER"
    cleaned = name
    for phrase in ['Wireless Earbuds', 'Wireless Earbud', 'Wireless Neckband', 'Wireless Speaker', 'CHARGER', 'Smart Watch', 'USB CABLE', 'CABLE', 'Power Bank']:
        cleaned = re.sub(phrase, '', cleaned, flags=re.IGNORECASE).strip()
    
    cleaned = re.sub(r'[\(\)\-]', ' ', cleaned).strip()
    cleaned = ' '.join(cleaned.split())
    
    if not cleaned or len(cleaned) < 3:
        cleaned = model if model else cat_info['type']
    
    # Ensure it starts with Target
    if not cleaned.lower().startswith('target'):
        cleaned = f"Target {cleaned}"
    
    # If model is present and not in cleaned, append model
    if model and model.lower() not in cleaned.lower():
        cleaned = f"{cleaned} ({model})"
        
    return cleaned

cleaned_products = []
seen_handles = set()

for i, p in enumerate(raw_products):
    cid = p.get('categoriesId')
    cat_info = CAT_MAP.get(cid)
    if not cat_info:
        continue
    
    img = p.get('image')
    if not img or not img.startswith('http'):
        continue
    
    raw_name = p.get('name') or ''
    model = p.get('modelNumber') or ''
    
    title = clean_title(raw_name, model, cat_info)
    
    # Generate clean handle
    handle = re.sub(r'[^a-z0-9]+', '-', title.lower()).strip('-')
    if handle in seen_handles:
        handle = f"{handle}-{p.get('id', i+1)}"
    seen_handles.add(handle)
    
    # Price logic
    base_price = cat_info['default_price']
    price_variation = (hash(handle) % 7 - 3) * 50
    price = max(149, base_price + price_variation)
    
    mrp_multiplier = 2.4 + (hash(handle) % 15) / 10.0
    compare_price = int(round(price * mrp_multiplier / 100.0) * 100) - 1
    if compare_price <= price:
        compare_price = price + 500
        
    discount = int(round((1 - (price / compare_price)) * 100))
    rating = round(4.2 + (abs(hash(handle)) % 7) / 10.0, 1)
    reviews_count = 150 + abs(hash(handle)) % 3200
    
    # Images list
    images = [img]
    extra_imgs = p.get('productImages') or []
    for ei in extra_imgs:
        if isinstance(ei, str) and ei.startswith('http') and ei not in images:
            images.append(ei)
    
    # If fewer than 3 images, duplicate or add fallback from category
    if len(images) < 2:
        images.append(img)
    
    # Variants
    var_count = 2 if len(images) <= 2 else 3
    selected_colors = COLOR_VARIANTS[:var_count]
    variants = []
    for v_idx, col in enumerate(selected_colors):
        variants.append({
            "id": f"var-{p.get('id', i+1)}-{v_idx+1}",
            "name": col["name"],
            "price": float(price),
            "comparePrice": float(compare_price),
            "image": images[0],
            "available": True
        })
    
    # Features
    features = cat_info['features'][:]
    if p.get('description') and len(p.get('description')) > 15:
        desc_lines = [l.strip() for l in p.get('description').split('\n') if len(l.strip()) > 8]
        if desc_lines:
            features[0] = desc_lines[0][:80]
            
    is_bestseller = (i % 3 == 0) or (p.get('rating', 0) >= 4)
    is_new = (i % 4 == 0)
    
    subtitle = f"{cat_info['type']} with {features[0]}"
    full_title = f"{title} | {cat_info['type']} - {features[1]}"
    
    cleaned_products.append({
        "id": str(p.get('id', 1000 + i)),
        "handle": handle,
        "title": title,
        "subtitle": subtitle,
        "fullTitle": full_title,
        "category": cat_info['name'],
        "productType": cat_info['type'],
        "price": float(price),
        "comparePrice": float(compare_price),
        "discount": discount,
        "rating": rating,
        "reviewsCount": reviews_count,
        "featuredImage": img,
        "images": images,
        "variants": variants,
        "features": features,
        "isBestseller": is_bestseller,
        "isNewLaunch": is_new,
        "inStock": True,
        "playbackTime": cat_info['specs']
    })

print(f"Generated {len(cleaned_products)} polished Target Mobiles products")

# Write out products.js
js_code = """// Auto-generated Target Mobiles products dataset
export const PRODUCTS = """ + json.dumps(cleaned_products, indent=2) + """;

export const getProductsByCategory = (categorySlug) => {
  const slugMap = {
    'smart-watches': 'Smart Watches',
    'true-wireless-earbuds': 'True Wireless Earbuds',
    'wireless-earphones': 'Wireless Neckbands',
    'wireless-neckbands': 'Wireless Neckbands',
    'wireless-headphones': 'Wireless Headphones',
    'wireless-speakers': 'Wireless Speakers',
    'chargers-and-cables': 'Chargers & Adapters',
    'usb-chargers': 'Chargers & Adapters',
    'usb-cables': 'USB Cables',
    'power-banks': 'Power Banks',
    'smart-batteries': 'Smart Batteries',
    'car-accessories': 'Car Accessories',
    'car-stands': 'Car Accessories',
    'wired-earphones': 'Wired Earphones',
    'best-sellers': 'ALL_BESTSELLERS',
    'daily-deals': 'ALL_DEALS'
  };

  const targetCategory = slugMap[categorySlug];
  if (!targetCategory) {
    return PRODUCTS.filter(p => 
      p.category.toLowerCase().includes(categorySlug.replace(/-/g, ' ').toLowerCase()) ||
      p.productType.toLowerCase().includes(categorySlug.replace(/-/g, ' ').toLowerCase())
    );
  }

  if (targetCategory === 'ALL_BESTSELLERS') {
    return PRODUCTS.filter(p => p.isBestseller);
  }
  if (targetCategory === 'ALL_DEALS') {
    return PRODUCTS.filter(p => p.discount >= 50);
  }

  return PRODUCTS.filter(p => p.category.toLowerCase() === targetCategory.toLowerCase());
};

export const getBestsellers = (limit = 12) => {
  return PRODUCTS.filter(p => p.isBestseller).slice(0, limit);
};

export const getDailyDeals = (limit = 8) => {
  return PRODUCTS.filter(p => p.discount >= 60).slice(0, limit);
};

export const getSignatureSeries = (limit = 8) => {
  return PRODUCTS.filter(p => p.category === 'True Wireless Earbuds' || p.category === 'Smart Watches').slice(0, limit);
};

export const getNirvanaSeries = (limit = 8) => {
  return getSignatureSeries(limit);
};

export const getProductByHandle = (handle) => {
  return PRODUCTS.find(p => p.handle === handle) || PRODUCTS[0];
};

export const getRelatedProducts = (currentHandle, category, limit = 4) => {
  return PRODUCTS
    .filter(p => p.handle !== currentHandle && (p.category === category || p.isBestseller))
    .slice(0, limit);
};
"""

with open('src/data/products.js', 'w', encoding='utf-8') as f:
    f.write(js_code)

print("Saved src/data/products.js successfully!")
