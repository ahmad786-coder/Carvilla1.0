# CarVilla — Buy & Sell Cars in Pakistan

A real-life style car marketplace built with HTML, CSS and JavaScript. Browse used cars with correct variant specs and Pakistan market prices, filter and sort listings, view full car details, compare up to three cars, save favourites, calculate monthly installments, and post your own car ad.

## Features
- Hero search (keyword, city, budget) like leading Pakistani car marketplaces
- 31 sample listings: Suzuki, Toyota, Honda, Kia, Hyundai, MG and Changan — each with correct engine, fuel, transmission, year, mileage, city and market-based price in PKR
- Filters: make, city, body type, fuel, transmission, price range, model year, favourites
- Sort by price, year and mileage
- Car detail view: full specs table, features, seller contact, EMI estimate, similar cars
- Compare up to 3 cars side by side; favourites saved in the browser
- EMI / car finance calculator (down payment, tenure, interest rate)
- Sell Your Car form with validation — your ad appears in listings instantly (saved in your browser; demo marketplace, no server database yet)
- Fully responsive, mobile menu, no horizontal scroll

## Run it
Open `index.html` in a browser, or serve the folder:
```
python -m http.server 8000
```
Then visit http://localhost:8000

## Data & photos
Sample listing prices follow the Pakistan used-car market (PakWheels asking-price ranges, Dec 2026). Listings are samples for demonstration — always inspect a car and verify documents before payment.
Car photos are free-license images from Wikimedia Commons; each listing shows its photographer/license credit. Photos represent the model/generation, not the individual car.

## Tech
Vanilla HTML/CSS/JS. Listings data in `data/cars.js`, app logic in `java script/script.js`, styles in `css/stylecar.css`.
