// Static storefront snapshot of backend/prisma/seed-data.ts.
// Keep stable p1-p16 IDs because public frontend routes use them.
// Needs real photos from the business: several products share one image, and p14 (dupatta), p15 (dhoti)
// and p16 (fabric) show sarees. p1's gallery also includes a different saree. See p3, p5, p7-p9, p12-p16.
export const products = [
    {
        id: "p1",
        name: "Royal Kanchipuram Silk",
        slug: "royal-kanchipuram-silk",
        price: 45000,
        originalPrice: 52000,
        category: "Wedding",
        description: "A masterpiece in pure mulberry silk, featuring intricate zari work inspired by temple architecture. This Kanchipuram saree is woven with double warp for enhanced durability and sheen.",
        details: [
            "Material: Pure Mulberry Silk",
            "Weave: Handwoven Double Warp",
            "Zari: Pure Silver with Gold Plating",
            "Occasion: Wedding & Bridal",
            "Care: Dry Clean Only"
        ],
        images: ["/images/collections/Gemini_Generated_Image_a504fwa504fwa504.webp", "/images/products/p1.webp", "/images/looks/look-blue.webp"],
        tags: ["Bridal", "Heavy Work", "Traditional", "Exclusives", "New"]
    },
    {
        id: "p2",
        name: "Classic Gold Border Pattu",
        slug: "classic-gold-border-pattu",
        price: 38000,
        category: "Kanchipuram",
        description: "Timeless elegance defined by a broad gold border against a rich contrasting body. Perfect for festive occasions and traditional ceremonies.",
        details: [
            "Material: Pure Silk",
            "Weave: Traditional Korvai",
            "Zari: Tested Zari",
            "Occasion: Festivals",
            "Care: Dry Clean Only"
        ],
        images: ["/images/collections/Gemini_Generated_Image_bhmtv9bhmtv9bhmt.webp", "/images/products/p2.webp", "/images/collections/kanchipuram.webp"],
        tags: ["Festive", "Classic", "Bestseller", "Traditional", "New"]
    },
    {
        id: "p3",
        name: "Soft Silk Pastel Dreams",
        slug: "soft-silk-pastel-dreams",
        price: 18500,
        category: "Soft Silk",
        description: "Lightweight and easy to drape, this soft silk saree comes in a contemporary pastel shade, ideal for day events and semi-formal gatherings.",
        details: [
            "Material: Soft Silk",
            "Weave: Lightweight Handloom",
            "Zari: Half Fine Zari",
            "Occasion: Party Wear",
            "Care: Dry Clean Only"
        ],
        images: ["/images/collections/Gemini_Generated_Image_vdqny5vdqny5vdqn.webp", "/images/collections/soft-silk.webp", "/images/looks/look-pink.webp"],
        tags: ["Modern", "Lightweight", "Pastel", "Soft Silk", "New"]
    },
    {
        id: "p4",
        name: "Temple Zari Weave",
        slug: "temple-zari-weave",
        price: 55000,
        category: "Wedding",
        description: "Richly woven with traditional temple borders, this saree represents the pinnacle of Kanchipuram craftsmanship.",
        details: [
            "Material: Pure Silk",
            "Weave: Heavy Bridal Weave",
            "Zari: High Quality Pure Zari",
            "Occasion: Grand Weddings",
            "Care: Dry Clean Only"
        ],
        images: ["/images/collections/Gemini_Generated_Image_vkgvmnvkgvmnvkgv.webp", "/images/collections/wedding.webp", "/images/looks/look-crimson.webp"],
        tags: ["Grand", "Temple Border", "Exclusive", "Exclusives", "Traditional"]
    },
    {
        id: "p5",
        name: "Vintage Green Handloom",
        slug: "vintage-green-handloom",
        price: 32000,
        category: "Kanchipuram",
        description: "A vintage-inspired shade of green with contrasting border, bringing back the charm of old-school Madras elegance.",
        details: [
            "Material: Handloom Silk",
            "Weave: Traditional Korvai",
            "Zari: Antique Finish",
            "Occasion: Traditional Events",
            "Care: Dry Clean Only"
        ],
        images: ["/images/looks/look-green.webp", "/images/collections/kanchipuram.webp"],
        tags: ["Vintage", "Handloom", "Elegant", "Traditional"]
    },
    {
        id: "p6",
        name: "Bridal Red Samudrika",
        slug: "bridal-red-samudrika",
        price: 65000,
        category: "Wedding",
        description: "The quintessential bridal red saree, adorned with intricate motifs symbolizing prosperity and auspicious beginnings.",
        details: [
            "Material: Pure Mulberry Silk",
            "Weave: Bridal Samudrika",
            "Zari: Pure Gold Zari",
            "Occasion: Muhurtham",
            "Care: Dry Clean Only"
        ],
        images: ["/images/hero/hero-model.webp", "/images/looks/look-crimson.webp"],
        tags: ["Bridal Red", "Premium", "Heavy", "New", "Exclusives"]
    },
    // Traditional Kanchipuram
    {
        id: "p7",
        name: "Auspicious Mustard Korvai Silk",
        slug: "mustard-korvai-silk",
        price: 42000,
        category: "Traditional",
        description: "Pure heirloom Kanchipuram handwoven in sacred turmeric yellow with contrast maroon Korvai borders and Mayil (peacock) buttas.",
        details: [
            "Material: 100% Pure Mulberry Silk",
            "Weave: Interlocking Korvai Petni",
            "Zari: Authentic Silver Tested Zari",
            "Occasion: Seemandham, Temple Festivals",
            "Care: Dry Clean Only"
        ],
        images: ["/images/looks/look-ivory.webp", "/images/products/p1.webp"],
        tags: ["Traditional", "Kanchipuram", "Korvai", "Bestseller"]
    },
    // Borderless Kanjivaram
    {
        id: "p8",
        name: "Ethereal Borderless Kanjivaram",
        slug: "ethereal-borderless-kanjivaram",
        price: 36000,
        category: "Borderless",
        description: "A contemporary drape with no border, allowing the seamless all-over zari jacquard body and majestic pallu to take centre stage.",
        details: [
            "Material: Pure Soft Kanchipuram Silk",
            "Weave: Borderless Jacquard",
            "Zari: Subtle Muted Rose-Gold Zari",
            "Occasion: Receptions, Sangeet",
            "Care: Dry Clean Only"
        ],
        images: ["/images/looks/look-pink.webp", "/images/collections/soft-silk.webp"],
        tags: ["Borderless", "Kanchipuram", "Modern", "New"]
    },
    // Fancy Kanjivarams
    {
        id: "p9",
        name: "Pastel Dual-Tone Fancy Kanjivaram",
        slug: "pastel-dual-tone-kanjivaram",
        price: 29500,
        category: "Fancy Kanjivarams",
        description: "An innovative weave blending heritage Kanchipuram texture with modern dual-tone shot silk hues and geometric motifs.",
        details: [
            "Material: Shot Pure Silk",
            "Weave: Contemporary Fancy Loom",
            "Zari: Copper & Champagne Zari",
            "Occasion: Cocktail, Festive Gatherings",
            "Care: Dry Clean Only"
        ],
        images: ["/images/looks/look-blue.webp", "/images/collections/soft-silk.webp"],
        tags: ["Fancy Kanjivarams", "Kanchipuram", "Fancy", "New"]
    },
    // Exclusives
    {
        id: "p10",
        name: "Heritage Thousand Butta Kanjivaram",
        slug: "thousand-butta-kanjivaram",
        price: 88000,
        category: "Exclusives",
        description: "A collector's item featuring the legendary Aayiram Butta (1,000 motifs) individually woven with silver and gold zari across 45 days.",
        details: [
            "Material: Grade-A Pure Mulberry Silk",
            "Weave: Aayiram Butta Masterpiece",
            "Zari: Real Silver & 24K Gold Zari",
            "Occasion: Royal Weddings, Heirlooms",
            "Care: Dry Clean Only"
        ],
        images: ["/images/collections/kanchipuram.webp", "/images/products/p1.webp"],
        tags: ["Exclusives", "Kanchipuram", "Collector", "Bridal"]
    },
    // Gift Sarees
    {
        id: "p11",
        name: "Festive Shrimathi Gift Silk Saree",
        slug: "festive-shrimathi-gift-silk",
        price: 12500,
        category: "Gift Sarees",
        description: "A lightweight pure silk saree thoughtfully curated for gifting during auspicious occasions, housewarmings, and wedding thamboolam.",
        details: [
            "Material: Pure Silk Warp",
            "Weave: Light Handloom",
            "Packaging: Complimentary Heritage Gift Box",
            "Occasion: Gifting, Varalakshmi Pooja",
            "Care: Dry Clean Only"
        ],
        images: ["/images/collections/soft-silk.webp", "/images/looks/look-pink.webp"],
        tags: ["Gift Sarees", "Gifts", "Gift", "Festive", "Bestseller"]
    },
    {
        id: "p12",
        name: "Kalyani Shagun Silk Saree",
        slug: "kalyani-shagun-silk",
        price: 15800,
        category: "Gift Sarees",
        description: "Adorned with sweet temple borders and delicate floral vines, accompanied by a customized festive gift card.",
        details: [
            "Material: Soft Pure Silk",
            "Weave: Festive Loom",
            "Packaging: Gold Ribbon Box Included",
            "Occasion: Weddings, Anniversaries",
            "Care: Dry Clean Only"
        ],
        images: ["/images/looks/look-green.webp", "/images/collections/wedding.webp"],
        tags: ["Gift Sarees", "Gifts", "Gift", "New"]
    },
    // Pavadas (Traditional Pattu Pavada for Girls)
    {
        id: "p13",
        name: "Pure Silk Kanchipuram Pattu Pavada",
        slug: "kanchipuram-pattu-pavada-girls",
        price: 14500,
        category: "Pavadas",
        description: "Handcrafted pure silk lehenga / pavada material set with rich traditional zari border for auspicious family celebrations.",
        details: [
            "Material: 100% Pure Kanchipuram Silk",
            "Component: Skirt fabric + Blouse fabric",
            "Zari: Gold Brocade Borders",
            "Occasion: Upanayanam, Temple Festivals, Diwalis",
            "Care: Dry Clean Only"
        ],
        images: ["/images/looks/look-pink.webp", "/images/collections/wedding.webp"],
        tags: ["Pavadas", "Kids", "Festive", "Traditional"]
    },
    // Dupattas
    {
        id: "p14",
        name: "Handwoven Kanchipuram Silk Dupatta",
        slug: "kanchipuram-silk-dupatta",
        price: 9800,
        category: "Dupattas",
        description: "An opulent pure silk stole adorned with intricate zari pallu and fringe tassels, perfect to elevate any anarkali or kurta.",
        details: [
            "Material: Pure Mulberry Silk",
            "Length: 2.5 Metres",
            "Zari: Fine Gold Zari Weave",
            "Occasion: Festive Wear, Receptions",
            "Care: Dry Clean Only"
        ],
        images: ["/images/looks/look-ivory.webp", "/images/collections/soft-silk.webp"],
        tags: ["Dupattas", "Dupatta", "Stole", "New"]
    },
    // Men's Corner (Dhotis & Angavastrams)
    {
        id: "p15",
        name: "Royal Pure Silk Mayilkan Dhoti & Angavastram",
        slug: "mayilkan-pure-silk-dhoti-set",
        price: 16500,
        category: "Men's Corner",
        description: "Authentic double-warp pure silk dhoti (Veshti) with matching Angavastram featuring auspicious Mayilkan (peacock eye) gold zari border.",
        details: [
            "Material: 100% Pure Mulberry Silk",
            "Size: 8 x 4 Muzham (Double Dhoti + Towel)",
            "Zari: Pure Tested Gold Zari",
            "Occasion: Groom's Muhurtham, Poojas, Festive",
            "Care: Dry Clean Only"
        ],
        images: ["/images/looks/look-ivory.webp", "/images/products/p1.webp"],
        tags: ["Men's Corner", "Mens", "Dhoti", "Veshti", "Traditional", "New"]
    },
    // Materials (Unstitched Silk Fabric)
    {
        id: "p16",
        name: "Pure Kanchipuram Brocade Silk Fabric",
        slug: "pure-kanchipuram-brocade-fabric",
        price: 4500,
        category: "Materials",
        description: "Running pure silk brocade yardage woven with dense floral jaal work, ideal for bridal blouses, sherwanis, or customized jackets.",
        details: [
            "Material: Pure Handloom Silk",
            "Width: 44 Inches",
            "Pricing: Per Metre",
            "Zari: Metallic Gold Threaded",
            "Care: Dry Clean Only"
        ],
        images: ["/images/looks/look-green.webp", "/images/collections/kanchipuram.webp"],
        tags: ["Materials", "Fabric", "Blouse Material", "Yardage"]
    }
];

export const collections = [
    {
        id: "c1",
        title: "Wedding Silks",
        slug: "wedding",
        image: "/images/collections/wedding.webp",
        description: "Handwoven masterpieces for the bride and her entourage."
    },
    {
        id: "c2",
        title: "Kanchipuram Classics",
        slug: "kanchipuram",
        image: "/images/collections/kanchipuram.webp",
        description: "The authentic weave of Kanchipuram, preserved in its purest form."
    },
    {
        id: "c3",
        title: "Soft Silks",
        slug: "soft-silk",
        image: "/images/collections/soft-silk.webp",
        description: "Contemporary lightweight silks for effortless elegance."
    },
    {
        id: "c4",
        title: "Gift Collections",
        slug: "gifts",
        image: "/images/collections/wedding.webp",
        description: "Thoughtful tokens of tradition for your loved ones."
    }
];
