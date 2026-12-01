# MVP Feature List - NK Automobiles

This document outlines the absolute minimum features required to build a launchable Minimum Viable Product (MVP). The goal is to validate the core user flow: **booking a service -> sharing on social media -> receiving a discount QR code -> redeeming the discount.**

---

## 1. User Roles & Authentication (Simplified)

For the MVP, we will support three roles: **Customer**, **Staff**, and **Admin**.

* **Customer Authentication**:
  * Register with Name, Email, Phone, WhatsApp Number, Instagram Handle, and Password.
  * Login / Logout.
* **Staff & Admin Authentication**:
  * Simple Login using pre-seeded email/password credentials (no self-registration for staff/admin in the MVP).

---

## 2. Customer Flow (MVP)

Keep the mobile/web interface simple and focused on booking and rewards.

* **Home Screen**:
  * Simple welcome message.
  * List of active rewards/discounts owned by the customer (with validity, service name, and a scannable QR code display).
* **Services Screen**:
  * List of available services with their standard price (e.g., Car Wash, Oil Change, Wheel Alignment).
  * A "Book Now" button for each service.
* **Booking Form**:
  * Select Date and Time slot.
  * Enter Vehicle Model & Number Plate.
* **My Bookings / History**:
  * List of bookings with their current status: `Booked` / `Completed` / `Cancelled`.
* **Discount Claim/Rewards Screen**:
  * An instruction page explaining how to get a discount (Post an Instagram Story tagging the shop's handle or a WhatsApp Status within 12 hours of service completion).
  * Lists details of the customer's social handles (Instagram handle, WhatsApp number) so they can make sure their profile info is accurate.

---

## 3. Staff Flow (MVP)

Staff are responsible for the physical services at the workshop.

* **Orders/Bookings List**:
  * View all bookings sorted by date/time.
  * Update booking status to `In Progress` and then `Completed`.
* **QR Code Scanner / Verification**:
  * A lightweight QR code scanner (using native `expo-camera` for mobile or `html5-qrcode` for web) to quickly scan the customer's discount QR.
  * A manual text-input fallback to enter the code manually if camera permission is denied.
  * Tapping "Apply Discount" marks that specific reward code as `Redeemed`.

---

## 4. Admin Flow (MVP)

The owner/manager manages services and reviews marketing proof.

* **Admin Dashboard**:
  * View counts: Total bookings today, active rewards, registered customers.
* **Daily Story Verification Flow**:
  * A dedicated dashboard displaying all orders completed in the last 24 hours.
  * Each order shows the customer's registered Instagram Handle (with a quick-link to open their profile) and WhatsApp number.
  * Admin manually reviews the stories/status updates on their mobile phone/app.
  * Admin checks off the order as "Story Verified" -> **Approve** or **Reject**.
  * **Approve action**: Generates a unique QR Code discount (using a lightweight generator library like `qrcode.react` or native rendering) with a 30-day validity and assigns it to the customer's account.
* **Service Management**:
  * Simple CRUD (Create, Read, Update, Delete) for services (Name, Price, Description).

---

## 5. Simplified Database Schema for MVP

```mermaid
erDiagram
    USER ||--o{ BOOKING : places
    USER ||--o{ REWARD : owns
    BOOKING ||--|| REWARD : triggers
    
    USER {
        string id PK
        string name
        string email
        string password
        string role "Customer / Staff / Admin"
        string phone
        string whatsapp
        string instagramHandle
    }
    
    SERVICE {
        string id PK
        string name
        string description
        float price
        boolean isActive
    }

    BOOKING {
        string id PK
        string customerId FK
        string serviceId FK
        datetime date
        string vehicleDetails
        string status "Booked / In Progress / Completed"
    }

    REWARD {
        string id PK
        string customerId FK
        string bookingId FK
        string qrCodeValue "Unique QR code hash"
        float discountPercent
        datetime expiryDate
        boolean isRedeemed
    }
```

---

## 6. Excluded from MVP (For Future Iterations)
* Automated Instagram Webhooks / Meta API integration (verification is fully manual by the admin daily).
* Screenshot upload verification (admin does manual checks directly on Instagram/WhatsApp).
* Multi-shop support (NK Automobiles only).
* In-app payment gateways (Customers pay at the shop).
* Live chat or messaging.
* Real-time GPS tracking of vehicles.
