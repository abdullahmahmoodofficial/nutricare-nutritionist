# NutriCare Nutrition Clinic

Website **#13 of the 100 Websites Challenge** — a complete, professional
website for a nutritionist clinic in Lahore, Pakistan.

Built by **Abdullah Mahmood**.

## What it is

A six-page nutrition clinic website for **NutriCare Nutrition Clinic**:

- **Home** (`index.html`) — hero with personal diet plans, in-clinic &
  video consultations and no crash diets, why the clinic, free first
  assessment banner, testimonials
- **Diet Plans** (`plans.html`) — weight loss (Rs. 5,000/month), weight
  gain (Rs. 4,500/month), diabetes-friendly (Rs. 6,000/month), general
  wellness (Rs. 3,500/month), sports performance (Rs. 7,500/month) and
  family nutrition (Rs. 9,000/month) — with a filter by goal
  (All / Lose weight / Gain weight / Health conditions / Fitness & family)
- **Consultation** (`consultation.html`) — how a consultation works in
  four steps, fee tables for in-clinic and video consultations
  (first consultation Rs. 2,000 in-clinic / Rs. 1,500 on video;
  follow-up Rs. 1,000 / Rs. 500), plus a BMI checker: enter height
  and weight and it shows your BMI category and suggests a plan
- **Booking** (`booking.html`) — three clear steps: pick goal &
  consultation, choose nutritionist, date & time, then confirm. Add
  an optional diet plan and pick in-clinic or video (video saves
  Rs. 500); the estimated cost updates live; a confirmed booking
  gets a reference like `NC-XXXXXX` and a one-tap WhatsApp
  confirmation to the clinic
- **About** (`about.html`) — Dt. Ayesha Rahman (Head Nutritionist,
  weight management), Dt. Sana Iqbal (diabetes & hormonal health),
  Dt. Mahnoor Khan (sports & family nutrition); monthly coaching
  packages — Essential Rs. 4,000/month, Complete Rs. 9,000/month,
  Premium Rs. 15,000/month (save up to 25% versus paying per visit);
  testimonials (4.9★ from 640+ clients) and FAQs
- **Contact** (`contact.html`) — Johar Town,
  Lahore. Mon–Thu & Sat 10:00 AM – 8:00 PM, Fri 10:00 AM –
  1:00 PM and 3:00 PM – 8:00 PM, Sunday closed.
  Call / WhatsApp 0300 987 6543,
  hello@nutricare.pk, Google Maps directions, and a message form

## How to run locally

No build step and no backend. Any static server works:

```bash
# Option 1 — Python (from this folder)
python3 -m http.server 8000
# then open http://localhost:8000

# Option 2 — just open index.html in a browser
```

Google Fonts (Manrope + Sora) load from fonts.googleapis.com; the site
falls back to system fonts offline.

## Project structure

```text
.
├── index.html            # Home
├── plans.html            # Diet plans & prices, with goal filter
├── consultation.html     # How consultations work, fees, BMI checker
├── booking.html          # Booking steps, live cost, reference + WhatsApp
├── about.html            # Nutritionists, coaching packages, testimonials, FAQs
├── contact.html          # Hours, location, message form
├── assets/
│   ├── css/
│   │   └── style.css     # All styles (responsive, light + dark)
│   ├── js/
│   │   └── script.js     # Menu, tabs, filter, BMI checker, booking
│   │                     # form + live estimate + reference + WhatsApp,
│   │                     # FAQ, hours highlight, open/closed badge
│   └── img/
│       ├── img-01.jpg    # Hero — nutritionist explaining a food chart
│       ├── img-02.jpg    # About — nutritionist with a client
│       ├── img-03.jpg    # About — healthy food bowls
│       ├── img-04.jpg    # About — fresh market vegetables
│       ├── img-05.jpg    # Plans banner — fresh salad bowl
│       └── img-06.jpg    # Visit — client measuring her waist
├── README.md
└── .gitignore
```

## Notes

- Bookings are front-end only: the form validates the required fields
  and shows an on-page confirmation. There is no server or database.
- Prices, nutritionists, hours and contact details are the clinic's own
  content from the finished website — please update them here if the
  clinic changes them.
- The hero "Open Now" badge is time-aware: it reads the visitor's
  clock against the opening hours above.
- Photos are real photos sourced from the public web for this demo
  website; replace them with the clinic's own photos before going live.

## Challenge

This is website #13 in Abdullah Mahmood's **100 Websites Challenge**
— one professional business website at a time, following the
"Top 100 Business Website Ideas for Pakistan" list.
