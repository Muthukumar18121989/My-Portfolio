-- Content addition — run once in the Supabase SQL Editor, after the code
-- that ships public/images/projects/ssg-products/ is live (the row points at
-- those images). Adds the SSG Products storefront as a public project.
--
-- Everything below describes what is visible on the live site
-- (https://ssg-product-dusky.vercel.app). No research, metrics, or client
-- results are claimed. Case-study sections with no source material are left
-- out; the project page skips missing sections. Edit any of it afterwards in
-- /admin/projects.
--
-- Safe to run twice: an existing 'ssg-products' row is left untouched.

insert into projects (
  slug, title, company, role, type, year, summary, featured, visibility, impact,
  hero_image_url, hero_image_alt, external_url, external_url_label,
  screenshot_style, screenshots_heading, sections, screenshots, sort_order
)
select
  'ssg-products',
  'SSG Products',
  'SSG Products',
  'UX / UI Designer',
  'E-commerce Website',
  '2026',
  'An online store for a homemade herbal hair and bath care brand, covering the brand story, product pages, checkout, and order tracking.',
  false,
  'public',
  array[
    'A complete storefront, from product browsing through checkout to order tracking',
    'Guest checkout and guest order tracking, with no account required',
    'Full ingredient lists on the product pages, matching what is printed on the pack'
  ],
  '/images/projects/ssg-products/banner.webp',
  'SSG Products online store — homepage shown on desktop and mobile',
  'https://ssg-product-dusky.vercel.app',
  'Visit website',
  'laptop',
  'Website Screens',
  $json${
    "overview": {
      "heading": "Overview",
      "body": "SSG Products makes homemade herbal hair and bath care from traditional ingredients. The website brings the range online: five products, each in its available pack sizes, with a brand story, online checkout, customer accounts, and order tracking."
    },
    "problem": {
      "heading": "Problem",
      "body": "SSG grew by word of mouth, from family to friends to a wider circle. Reaching people outside that circle meant the website had to do what a personal recommendation used to do: explain where the products come from, show exactly what is in them, and make ordering simple."
    },
    "journey": {
      "heading": "Customer Journey",
      "body": "A shopper picks a product, chooses a pack size, and either adds it to the cart or buys it straight away. Checkout works without an account. Every order gets an order number, which the customer can use with their email or phone number to follow the order, whether or not they signed up."
    },
    "uiDesign": {
      "heading": "UI Design",
      "body": "A warm cream background, leaf green actions, and deep brown text echo the kraft pouches and herbs in the product photography. A characterful serif carries the headlines, and a clean sans-serif handles prices, forms, and product details. The same layout adapts from desktop to mobile."
    },
    "decisions": {
      "heading": "Design Decisions",
      "body": "Ingredients are treated as main content, with the full list on the product page and a combined view on the homepage. Choosing a pack size updates the price, MRP, and discount together, so the cost is clear before checkout. Order tracking asks for both the order number and a contact detail, and the page explains why: so nobody else can look up a delivery address."
    }
  }$json$::jsonb,
  $json$[
    { "src": "/images/projects/ssg-products/home.webp", "caption": "Homepage" },
    { "src": "/images/projects/ssg-products/products.webp", "caption": "Product range" },
    { "src": "/images/projects/ssg-products/product-detail.webp", "caption": "Product page with pack sizes and ingredients" },
    { "src": "/images/projects/ssg-products/our-story.webp", "caption": "Brand story" },
    { "src": "/images/projects/ssg-products/track-order.webp", "caption": "Order tracking without an account" }
  ]$json$::jsonb,
  coalesce(max(sort_order), -1) + 1
from projects
on conflict (slug) do nothing;
