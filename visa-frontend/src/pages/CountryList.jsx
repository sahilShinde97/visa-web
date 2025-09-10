import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const countries = [
  {
    id: 1,
    name: "Dubai",
    types: "Tourist, Work, Visit",
    documents: "Passport, Photo, Travel itinerary, Sponsor details",
    processing: "3-7 days",
    validity: "30 to 90 days",
    note: "Work visa requires employer sponsorship",
    image: "/assets/dubai.jpg",
  },
  {
    id: 2,
    name: "USA",
    types: "C1/D, B1/B2",
    documents: "DS-160, Passport, Photo, Invitation letter",
    processing: "5-15 days",
    validity: "Varies by visa type",
    note: "Interview required in most cases",
    image: "/assets/usa.jpg",
  },
  {
    id: 3,
    name: "Schengen",
    types: "Multiple European countries",
    documents: "Passport, Travel insurance, Flight tickets, Hotel bookings",
    processing: "15 days",
    validity: "90 days within 180 days",
    note: "Allows travel within Schengen zone",
    image: "/assets/schengen.jpg",
  },
  {
    id: 4,
    name: "Thailand",
    types: "Tourist, Visa on Arrival, e-Visa",
    documents: "Passport, Photo, Proof of funds",
    processing: "2-5 days",
    validity: "15-60 days",
    note: "Visa on arrival available for select nationalities",
    image: "/assets/thailand.jpg",
  },
  {
    id: 5,
    name: "Malaysia",
    types: "Tourist, eNTRI, Work visa",
    documents: "Passport, Photo, Sponsor details",
    processing: "3-7 days",
    validity: "30 to 90 days",
    note: "eNTRI for Indian nationals available",
    image: "/assets/malaysia.jpg",
  },
  {
    id: 6,
    name: "Vietnam",
    types: "Tourist visa, e-Visa",
    documents: "Passport, Photo, Travel plan",
    processing: "3-5 days",
    validity: "30 days",
    note: "e-Visa available for limited countries",
    image: "/assets/vietnam.jpg",
  },
  {
    id: 7,
    name: "Sri Lanka",
    types: "ETA (Electronic Travel Authorization)",
    documents: "Passport, Photo, Return ticket",
    processing: "1-3 days",
    validity: "30 days",
    note: "Apply online before travel",
    image: "/assets/srilanka.jpg",
  },
];

export default function CountryList() {
  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h1 className="text-4xl font-extrabold text-center mb-12 text-gray-800">
            🌍 Country-wise Visa Process Guide
          </h1>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {countries.map((country) => (
              <div
                key={country.id}
                className="bg-white/60 backdrop-blur-md border border-white/30 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-3"
              >
                <div className="overflow-hidden rounded-xl mb-4">
                  <img
                    src={country.image}
                    alt={country.name}
                    className="w-full h-44 object-cover rounded-xl transform transition duration-500 hover:scale-110"
                  />
                </div>
                <h2 className="text-2xl font-bold mb-3 text-blue-700">
                  {country.name} Visa
                </h2>
                <p className="mb-1">
                  <span className="font-semibold">Types:</span> {country.types}
                </p>
                <p className="mb-1">
                  <span className="font-semibold">Documents:</span>{" "}
                  {country.documents}
                </p>
                <p className="mb-1">
                  <span className="font-semibold">Processing Time:</span>{" "}
                  {country.processing}
                </p>
                <p className="mb-1">
                  <span className="font-semibold">Validity:</span>{" "}
                  {country.validity}
                </p>
                <p className="mb-2">
                  <span className="font-semibold">Note:</span> {country.note}
                </p>
                <a
                  href={`/apply/${country.id}`}
                  className="mt-4 inline-block px-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium shadow hover:shadow-xl transition-transform transform hover:scale-105"
                >
                  Apply Now →
                </a>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
