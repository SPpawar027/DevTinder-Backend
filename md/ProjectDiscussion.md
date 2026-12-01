# Service booking app for a Automobile Shop Name NK Automobiles

- this app is only for a single shop ( only manage one shop).

`The main goal of this app to Make marketing easy for the shop.
and Give Discount to the Customer based on they promote their service on Instagram or WhatsApp ( with proper mention).
 `

## flow:

- services book by customer and after service completed get a chance for discount based on Story upload or not on Instagram or WhatsApp within 12 hours ( with proper mention of Instagram Handle of shop).

- Customer can upload Story on Instagram or WhatsApp ( with proper mention of Instagram Handle of shop).

- Then next day admin check all the orders and if Story is uploaded then give discount to the customer in the form of QR Code with validity and on which services you get discount.

- when he comes within the validity of discount then he can use the discount to get the service.

- if he comes after the validity then he can't use the discount.

### Admin: i can build whole admin in React.

Admin: in mobile app we give two tabs for giving discount on orders by checking there instagram because it is easy to check there instagram on Mobile.

### Mobile App: bottom tabs Home , Services , Rewards , Profile and then auth screens (Login , Register).

#### user:

App : Home- old records of services and offers of today and sale.
Services- show all the available services in the shop with the discount if any.
QR Code- show the QR Code of the discount.
Rewards- the rewards list of the customer.
Profile- the profile of the customer.

#### Staff:

Orders- show all the orders of the shop.
QR Code- For scanning the service after it is completed.
Profile- the profile of the staff.

#### admin:

Dashboard : show all the orders,reward ,user,staff,service counts of the shop.
Services- show all the available services in the shop with the discount if any.
Orders- show all the orders of the shop.

All Rewards list : show all the rewards of the shop.

## Members : Admin , User = Customer , Staff , Manager.

### Features :

- Show Services available in the shop.
- Book a service by Customer.
- After Service completed get a chance for discount based on Story upload or not on Instagram or WhatsApp ( with proper mention).
- Manager and Staff can complete status of the service but don't change the status after mark "Completed" only admin has right to do that.
- Admin can manage the services available in the shop.
- Admin can manage the staff of the shop.

## Customer Schema:

- Name
- Email
- Password
- Address
- TimeStamp
- Status (Active or Inactive)
- Role (Customer or Admin or Manager or Staff)
- Verification Status (Verified or Unverified)

<!-- digital info require verification from admin -->

- Phone
- WhatsApp No.
- Instagram Handle.
- Instagram Public | Private.
- Instagram Follower or not.

## Service Schema:

- Name
- Description
- Price
- TimeStamp
- Images (Multiple)
- Status (Active or Inactive)
- sequence (for display)

## Staff Schema:

- Name
- Email
- Password
- Address
- TimeStamp
- Status (Active or Inactive)
- Role (Staff or Admin or Manager or Customer)
