# Backend Integration Plan (PHP & MySQL)

This frontend is structured for seamless future integration with PHP 8+ and MySQL without redesigning the UI:

1. **Database Schema**:
   - `products` (id, slug, name, category_id, subcategory, short_desc, full_desc, specs_json, customisation_json, featured, status)
   - `product_images` (id, product_id, image_path, sort_order)
   - `categories` (id, name, slug, description)
   - `enquiries` (id, type, full_name, company_name, designation, email, phone, category, product_name, quantity, budget, delivery_date, customisation, message, file_path, created_at)
   - `portfolio_items` (id, title, category, image_path, sort_order)
   - `testimonials` (id, client_name, company, quote, is_active)
   - `admin_users` (id, email, password_hash, role)
2. **API Endpoints**:
   - `GET /api/products.php` — returns JSON matching `window.SND_PRODUCTS` in `assets/js/products-data.js`.
   - `POST /api/quote.php` & `POST /api/contact.php` — server-side validation, file upload sanitisation, MySQL insert, and SMTP email notification.
3. **Admin Panel**:
   - Session-authenticated dashboard for managing products, categories, enquiries, portfolio, testimonials, and SEO metadata.
