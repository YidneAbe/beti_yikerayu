# Implementation Plan: Multi-Lingual, Verified Rental Marketplace (Ethiopia)

## 1. Firebase Data Structure

### `users` (Collection)
- `uid`: String (Primary Key)
- `displayName`: String
- `email`: String
- `phoneNumber`: String
- `role`: Enum ("tenant", "promoter", "admin")
- `isVerified`: Boolean
- `identityDocumentUrl`: String (for promoters)
- `rating`: Number (Average)
- `reviewCount`: Number
- `preferredLanguage`: String ("am", "en", "om", "ti")
- `createdAt`: Timestamp

### `listings` (Collection)
- `id`: String (Primary Key)
- `promoterId`: String (Reference to users.uid)
- `title`: Map { "en": String, "am": String, ... }
- `description`: Map { "en": String, "am": String, ... }
- `price`: Number (Monthly Rent)
- `deposit`: Number
- `commission`: Number
- `currency`: String (default "ETB")
- `location`: Map
  - `region`: String
  - `subCity`: String (if Addis Ababa)
  - `woreda`: String
  - `geopoint`: GeoPoint (lat, lng)
  - `addressDetails`: String
- `propertyType`: String (Apartment, House, Studio, etc.)
- `amenities`: Array<String>
- `images`: Array<String> (Firebase Storage URLs)
- `status`: Enum ("draft", "pending_payment", "active", "rented", "hidden")
- `paymentId`: String (Reference to payments.id)
- `createdAt`: Timestamp
- `updatedAt`: Timestamp

### `payments` (Collection)
- `id`: String (Primary Key)
- `listingId`: String (Reference to listings.id)
- `userId`: String (Reference to users.uid)
- `amount`: Number
- `method`: Enum ("Telebirr", "CBE_Birr")
- `transactionReference`: String
- `status`: Enum ("pending", "completed", "failed")
- `verifiedByAdmin`: Boolean
- `createdAt`: Timestamp

### `reviews` (Collection)
- `id`: String (Primary Key)
- `fromUserId`: String
- `toUserId`: String
- `listingId`: String
- `rating`: Number (1-5)
- `comment`: String
- `type`: Enum ("tenant_to_promoter", "promoter_to_tenant")
- `createdAt`: Timestamp

### `locations` (Collection - Static Metadata)
- `id`: String (Region Name)
- `subCities`: Array<Object>
  - `name`: String
  - `woredas`: Array<String>

---

## 2. Flutter Package Recommendations

### Core & Firebase
- `firebase_core`: Base Firebase setup.
- `cloud_firestore`: Real-time database.
- `firebase_auth`: User authentication (Phone/Email).
- `firebase_storage`: Image uploads.

### Maps & Location
- `google_maps_flutter`: For the map picker and proximity display.
- `geolocator`: To get user's current location.
- `geocoding`: To turn coordinates into addresses.

### Internationalization (i18n)
- `easy_localization`: Robust multi-language support (Amharic, English, Afan Oromo, Tigrigna).

### UI & UX
- `image_picker`: For promoters to select property photos.
- `cached_network_image`: Efficient image loading.
- `flutter_spinkit`: Loading indicators.
- `font_awesome_flutter`: Additional icons.

### Payments & API
- `dio`: For making API calls to Telebirr/CBE payment gateways.
- `url_launcher`: To open payment apps or dial USSD codes.

---

## 3. Admin Dashboard Outline (Web-based)

### Dashboard Overview
- Total active listings vs. pending.
- Revenue from listing fees.
- User growth metrics.

### User Management
- **Verification Queue**: Review identity documents for promoters.
- **User Search**: Ban/Suspend fraudulent accounts.
- **Rating Moderation**: Handle disputes in the two-way rating system.

### Listing Moderation
- **Approval Workflow**: Review pending listings for quality and accuracy.
- **Flagged Content**: Quick action on reported listings.

### Payment Verification
- Manual verification of bank transfers (CBE) if API integration is not fully automated.
- Transaction logs.

### Content Management
- Update location hierarchy (adding new woredas/sub-cities).
- Manage promotional banners.

---

## 4. Multi-Lingual Strategy
- Use JSON files for translations: `en.json`, `am.json`, `om.json`, `ti.json`.
- Store property titles/descriptions as Maps in Firestore to allow multi-lingual content per listing.
