import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Phone, Mail, MapPin, Clock, Shield, Users, Euro, CheckCircle, Car, Plane, Calendar, Briefcase, Crown, Timer } from 'lucide-react'
import './App.css'

// Import vehicle images
import mercedesMinibus from './assets/mercedes_minibus_van.jpeg'
import mercedesSClass from './assets/mercedes_berline_s_class.jpeg'
import mercedesEClass from './assets/mercedes_berline_e_class.jpeg'
import mercedesLuxuryVan from './assets/mercedes_luxury_van_sunset.png'

// Import new bus images
import bus60Places from './assets/bus_60_places.png'
import bus50Places from './assets/bus_50_places.png'
import bus30Places from './assets/bus_30_places.png'

function App() {
  const [activeVehicle, setActiveVehicle] = useState(0)

  const vehicles = [
    {
      name: "Mercedes Minibus/Van",
      capacity: "1-8 passagers",
      image: mercedesMinibus,
      description: "Idéal pour les groupes et les excursions"
    },
    {
      name: "Mercedes Classe S",
      capacity: "1-4 passagers",
      image: mercedesSClass,
      description: "Luxe et confort pour vos déplacements VIP"
    },
    {
      name: "Mercedes Classe E",
      capacity: "1-4 passagers", 
      image: mercedesEClass,
      description: "Élégance et performance pour tous vos trajets"
    },
    {
      name: "Mercedes Van de Luxe",
      capacity: "1-8 passagers",
      image: mercedesLuxuryVan,
      description: "Le summum du transport de groupe premium"
    }
  ]

  const services = [
    {
      icon: <Plane className="w-8 h-8" />,
      title: "Transferts Aéroport",
      description: "Service de transfert vers et depuis l'aéroport international de Bruxelles"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Excursions Touristiques",
      description: "Découvrez Bruxelles et la Belgique avec nos chauffeurs expérimentés"
    },
    {
      icon: <Crown className="w-8 h-8" />,
      title: "Événements Spéciaux",
      description: "Mariages, baptêmes, anniversaires - transport de luxe pour vos occasions spéciales"
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Transport d'Affaires",
      description: "Solutions de transport professionnel pour entreprises et cadres"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Service VIP",
      description: "Transport discret et sécurisé pour personnalités et célébrités"
    },
    {
      icon: <Timer className="w-8 h-8" />,
      title: "Location Longue Durée",
      description: "Forfaits demi-journée, journée complète et services prolongés"
    }
  ]

  const features = [
    {
      icon: <Clock className="w-12 h-12 text-yellow-600" />,
      title: "Ponctualité Garantie",
      description: "Planification d'itinéraires optimisée tenant compte de l'heure, météo et trafic"
    },
    {
      icon: <Users className="w-12 h-12 text-yellow-600" />,
      title: "Chauffeurs Professionnels",
      description: "Chauffeurs expérimentés, formés et discrets pour tous vos trajets"
    },
    {
      icon: <Euro className="w-12 h-12 text-yellow-600" />,
      title: "Prix Fixes",
      description: "Tarifs fixés à l'avance, pas de mauvaise surprise"
    },
    {
      icon: <Shield className="w-12 h-12 text-yellow-600" />,
      title: "Discrétion Assurée",
      description: "Service et sécurité irréprochable pour tous vos déplacements"
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img src="/logo-improved.png" alt="Chauffeur BXL" className="h-10 w-auto" />
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#accueil" className="text-gray-700 hover:text-yellow-600 transition-colors">Accueil</a>
              <a href="#services" className="text-gray-700 hover:text-yellow-600 transition-colors">Services</a>
              <a href="#flotte" className="text-gray-700 hover:text-yellow-600 transition-colors">Flotte</a>
              <a href="#location-bus" className="text-gray-700 hover:text-yellow-600 transition-colors">Location Bus</a>
              <a href="#contact" className="text-gray-700 hover:text-yellow-600 transition-colors">Contact</a>
            </nav>
            <a href="tel:+3225520905">
              <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
                <Phone className="w-4 h-4 mr-2" />
                +32 2 552 09 05
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="accueil" className="relative bg-gray-900 text-white py-24" style={{
        backgroundImage: 'url(/hero-background.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Chauffeur privé <span className="text-yellow-400">Bruxelles</span>
          </h1>
          <p className="text-xl md:text-2xl mb-4">
            Chauffeur privé à Bruxelles et dans toute la Belgique
          </p>
          <p className="text-lg mb-8 max-w-3xl mx-auto">
            Service transport privé de personnes pour Entreprises et Particuliers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact">
              <Button size="lg" className="bg-yellow-600 hover:bg-yellow-700 text-white">
                Réserver Maintenant
              </Button>
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            <Badge variant="secondary" className="bg-yellow-600/20 text-yellow-400 text-sm px-4 py-2">
              Depuis 2005
            </Badge>
            <Badge variant="secondary" className="bg-yellow-600/20 text-yellow-400 text-sm px-4 py-2">
              24/7 Disponible
            </Badge>
            <Badge variant="secondary" className="bg-yellow-600/20 text-yellow-400 text-sm px-4 py-2">
              Chauffeurs Bilingues
            </Badge>
          </div>
        </div>
      </section>

      {/* Location Bus et Minibus Section - PRIORITY BUSINESS */}
      <section id="location-bus" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Location <span className="text-yellow-400">Bus et Minibus</span> Bruxelles
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Découvrez les Meilleures Offres de Location d'Autocar à Bruxelles pour Vos Voyages en Groupe
            </p>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
              <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Confort Optimal</h3>
              <p className="text-gray-300">Sièges ergonomiques, Wi-Fi et climatisation pour un voyage agréable</p>
            </div>
            <div className="text-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
              <Shield className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Sécurité Renforcée</h3>
              <p className="text-gray-300">Chauffeurs certifiés et véhicules inspectés mensuellement</p>
            </div>
            <div className="text-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
              <Users className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Économies Substantielles</h3>
              <p className="text-gray-300">Jusqu'à 40% moins cher que le train pour les groupes</p>
            </div>
          </div>

          {/* Pricing Table */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center mb-8">Nos Tarifs Bus et Minibus</h3>
            <div className="overflow-x-auto">
              <table className="w-full bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden">
                <thead className="bg-yellow-600">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Type d'Autocar</th>
                    <th className="px-6 py-4 text-left font-semibold">Capacité</th>
                    <th className="px-6 py-4 text-left font-semibold">Budget Journalier</th>
                    <th className="px-6 py-4 text-left font-semibold">Idéal pour</th>
                  </tr>
                </thead>
                <tbody className="text-white">
                  <tr className="border-b border-white/20">
                    <td className="px-6 py-4 font-semibold">Grand Autocar</td>
                    <td className="px-6 py-4">50+</td>
                    <td className="px-6 py-4 text-yellow-400 font-semibold">À partir de 600€</td>
                    <td className="px-6 py-4">Écoles, événements</td>
                  </tr>
                  <tr className="border-b border-white/20">
                    <td className="px-6 py-4 font-semibold">Minibus</td>
                    <td className="px-6 py-4">8–20</td>
                    <td className="px-6 py-4 text-yellow-400 font-semibold">À partir de 200€</td>
                    <td className="px-6 py-4">Transferts, petits groupes</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-semibold">Luxe</td>
                    <td className="px-6 py-4">30</td>
                    <td className="px-6 py-4 text-yellow-400 font-semibold">À partir de 900€</td>
                    <td className="px-6 py-4">Mariages, entreprises</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Bus Fleet */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center mb-12">Notre Flotte d'Autocars</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden">
                <img 
                  src={bus60Places} 
                  alt="Cars 60 places"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-xl font-bold text-yellow-400 mb-2">Cars 60 places</h4>
                  <p className="text-gray-300 mb-4">Écoles, événements</p>
                  <div className="mb-4">
                    <Badge variant="secondary" className="bg-yellow-600 text-white">
                      50+ passagers
                    </Badge>
                  </div>
                  <div className="text-2xl font-bold text-yellow-400 mb-4">À partir de 600€</div>
                  <div className="mb-4">
                    <h5 className="font-semibold mb-2">Équipements inclus:</h5>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      {['DVD', 'Climatisation', 'Sièges inclinables', 'Ceintures de sécurité', 'Machines à café', 'WC', 'Frigo'].map((feature, index) => (
                        <div key={index} className="flex items-center">
                          <CheckCircle className="w-3 h-3 text-green-400 mr-1" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden">
                <img 
                  src={bus50Places} 
                  alt="Cars 50 places"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-xl font-bold text-yellow-400 mb-2">Cars 50 places</h4>
                  <p className="text-gray-300 mb-4">Groupes moyens, excursions</p>
                  <div className="mb-4">
                    <Badge variant="secondary" className="bg-yellow-600 text-white">
                      40-50 passagers
                    </Badge>
                  </div>
                  <div className="text-2xl font-bold text-yellow-400 mb-4">À partir de 500€</div>
                  <div className="mb-4">
                    <h5 className="font-semibold mb-2">Équipements inclus:</h5>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      {['DVD', 'Climatisation', 'Sièges inclinables', 'Ceintures de sécurité', 'Machines à café', 'WC', 'Frigo'].map((feature, index) => (
                        <div key={index} className="flex items-center">
                          <CheckCircle className="w-3 h-3 text-green-400 mr-1" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden">
                <img 
                  src={bus30Places} 
                  alt="Cars 30 places"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-xl font-bold text-yellow-400 mb-2">Cars 30 places</h4>
                  <p className="text-gray-300 mb-4">Petits groupes, transferts</p>
                  <div className="mb-4">
                    <Badge variant="secondary" className="bg-yellow-600 text-white">
                      20-30 passagers
                    </Badge>
                  </div>
                  <div className="text-2xl font-bold text-yellow-400 mb-4">À partir de 400€</div>
                  <div className="mb-4">
                    <h5 className="font-semibold mb-2">Équipements inclus:</h5>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      {['DVD', 'Climatisation', 'Sièges inclinables', 'Ceintures de sécurité', 'Machines à café', 'WC', 'Frigo'].map((feature, index) => (
                        <div key={index} className="flex items-center">
                          <CheckCircle className="w-3 h-3 text-green-400 mr-1" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Company Description */}
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-6">Avec Chauffeur Bruxelles, on voyage tranquille</h3>
            <p className="text-lg text-gray-300 max-w-4xl mx-auto mb-8">
              Chauffeur Bruxelles société d'autocar Bruxelles (Belgique) met à votre disposition une gamme d'autocar, 
              Bus et Minibus adaptée à tout type de déplacements qui répondent parfaitement à vos besoins au départ de toute la Belgique. 
              Faites appel à notre entreprise pour vos voyages en Belgique ou en Europe.
            </p>
            
            <div className="mb-8">
              <h4 className="text-xl font-semibold mb-4">Vous cherchez une location de bus, minibus ou voiture avec chauffeur à Bruxelles ?</h4>
              <p className="text-gray-300 mb-6">
                Contactez nous pour recevoir des renseignements sur les moyens de paiement, sur le tarif d'une course, 
                sur le nombre de passagers autorisés
              </p>
              <a href="tel:+3225520905" className="inline-block bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-3 px-8 rounded-lg transition-colors">
                +32 2 552 09 05
              </a>
            </div>

            <div>
              <h4 className="text-xl font-semibold mb-4">Demandez vos devis pour trouver votre transporteur au meilleur prix</h4>
              <p className="text-gray-300 mb-6">
                Si vous êtes à la recherche d'un autocar bus, minibus pour une visite, excursion et voyage de groupe en Belgique ou en Europe
              </p>
              <a href="#contact" className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg transition-colors">
                RÉSERVER EN LIGNE
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos Services Premium</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Notre société de services met à votre disposition un chauffeur VTC pour la durée que vous souhaitez
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="text-yellow-600 mb-4">{service.icon}</div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section id="flotte" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Notre Flotte Mercedes</h2>
            <p className="text-xl text-gray-600">
              Des véhicules confortables pour vos déplacements
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src={vehicles[activeVehicle].image} 
                alt={vehicles[activeVehicle].name}
                className="w-full h-80 object-cover rounded-lg shadow-lg"
              />
              <div className="flex gap-2 mt-4 justify-center">
                {vehicles.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveVehicle(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      activeVehicle === index ? 'bg-yellow-600' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {vehicles[activeVehicle].name}
              </h3>
              <p className="text-xl text-yellow-600 mb-4">
                {vehicles[activeVehicle].capacity}
              </p>
              <p className="text-gray-600 mb-6">
                {vehicles[activeVehicle].description}
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {vehicles.map((vehicle, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveVehicle(index)}
                    className={`p-4 rounded-lg border-2 transition-colors text-left ${
                      activeVehicle === index 
                        ? 'border-yellow-600 bg-yellow-50' 
                        : 'border-gray-200 hover:border-yellow-300'
                    }`}
                  >
                    <div className="font-semibold text-sm">{vehicle.name}</div>
                    <div className="text-xs text-gray-500">{vehicle.capacity}</div>
                  </button>
                ))}
              </div>
              <a href="#contact">
                <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
                  Demander un Devis
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Content - Location Bus avec Chauffeur Bruxelles */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-indigo-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Location Bus avec <span className="text-yellow-400">Chauffeur Bruxelles</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Service Premium de Location d'Autocar avec Chauffeur Professionnel en Belgique et Europe
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-yellow-400">Pourquoi Choisir Notre Service de Location Bus avec Chauffeur ?</h3>
              <div className="space-y-4 text-gray-300">
                <p className="text-lg">
                  <strong>Chauffeur Bruxelles</strong> est votre partenaire de confiance pour la location de bus avec chauffeur professionnel. 
                  Depuis plus de 15 ans, nous offrons des services de transport de groupe exceptionnels dans toute la Belgique et l'Europe.
                </p>
                <p>
                  Notre flotte moderne d'autocars équipés et nos chauffeurs expérimentés garantissent un voyage confortable et sécurisé 
                  pour tous vos déplacements en groupe, qu'il s'agisse d'excursions touristiques, de transferts d'entreprise ou d'événements spéciaux.
                </p>
                <p>
                  Avec <strong>Chauffeur Bruxelles</strong>, bénéficiez d'un service personnalisé adapté à vos besoins spécifiques, 
                  des tarifs compétitifs et la tranquillité d'esprit d'un transport professionnel.
                </p>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-6 text-yellow-400">Nos Destinations Populaires</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-400 mb-2">Belgique</h4>
                  <ul className="text-sm text-gray-300 space-y-1">
                    <li>• Bruxelles - Anvers</li>
                    <li>• Bruxelles - Gand</li>
                    <li>• Bruxelles - Bruges</li>
                    <li>• Bruxelles - Liège</li>
                  </ul>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-400 mb-2">Europe</h4>
                  <ul className="text-sm text-gray-300 space-y-1">
                    <li>• Paris - France</li>
                    <li>• Amsterdam - Pays-Bas</li>
                    <li>• Cologne - Allemagne</li>
                    <li>• Luxembourg</li>
                  </ul>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-400 mb-2">Aéroports</h4>
                  <ul className="text-sm text-gray-300 space-y-1">
                    <li>• Aéroport de Bruxelles</li>
                    <li>• Aéroport de Charleroi</li>
                    <li>• Aéroport de Liège</li>
                    <li>• Charles de Gaulle</li>
                  </ul>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-400 mb-2">Événements</h4>
                  <ul className="text-sm text-gray-300 space-y-1">
                    <li>• Mariages</li>
                    <li>• Séminaires</li>
                    <li>• Excursions scolaires</li>
                    <li>• Voyages d'affaires</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center mb-12">Avantages de la Location Bus avec Chauffeur</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
                <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold mb-3">Transport de Groupe Économique</h4>
                <p className="text-gray-300">
                  Réduisez vos coûts de transport en partageant les frais entre tous les passagers. 
                  Plus économique que les transports individuels pour les groupes de 8 personnes et plus.
                </p>
              </div>
              <div className="text-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
                <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold mb-3">Sécurité et Confort Garantis</h4>
                <p className="text-gray-300">
                  Chauffeurs professionnels certifiés, véhicules inspectés régulièrement, 
                  assurance complète et équipements de sécurité conformes aux normes européennes.
                </p>
              </div>
              <div className="text-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
                <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold mb-3">Flexibilité et Ponctualité</h4>
                <p className="text-gray-300">
                  Horaires adaptés à vos besoins, itinéraires personnalisés, 
                  service 24h/7j disponible pour tous vos déplacements urgents ou planifiés.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center bg-yellow-600 text-white p-8 rounded-lg">
            <h3 className="text-3xl font-bold mb-4">Réservez Votre Bus avec Chauffeur Maintenant</h3>
            <p className="text-xl mb-6">
              Contactez-nous pour un devis personnalisé et découvrez pourquoi plus de 10,000 clients nous font confiance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+3225520905">
                <Button size="lg" className="bg-white text-yellow-600 hover:bg-gray-100">
                  <Phone className="w-5 h-5 mr-2" />
                  Appeler Maintenant: +32 2 552 09 05
                </Button>
              </a>
              <a href="#contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Mail className="w-5 h-5 mr-2" />
                  Demander un Devis Gratuit
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pourquoi Nous Choisir</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Service de Transport Premium
              </h2>
              <p className="text-gray-600 mb-6">
                Notre société de transport de personnes spécialisée dans les transferts à Bruxelles et sa région. 
                Nous proposons un service de transferts pour nos clients privés ou professionnels.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Location de voiture de luxe avec chauffeur privé</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Transferts Gares et Aéroports de Bruxelles</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Transferts vers la Belgique et toute l'Europe</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span>Location de voiture avec chauffeur à la journée</span>
                </div>
              </div>
            </div>
            <div>
              <Card className="p-6">
                <CardHeader>
                  <CardTitle>Moyens de Paiement</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li>• Carte bancaire (Visa & Mastercard)</li>
                    <li>• American Express</li>
                    <li>• Espèces</li>
                    <li>• Virement bancaire</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">Ils nous font Confiance</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            <div className="text-2xl font-bold text-gray-400">Real Wave</div>
            <div className="text-2xl font-bold text-gray-400">uutre</div>
            <div className="text-2xl font-bold text-gray-400">INNER</div>
            <div className="text-2xl font-bold text-gray-400">GABO</div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Contactez-nous</h2>
            <p className="text-xl text-gray-600">
              Le service client de Chauffeur Bruxelles est joignable directement
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <Card className="p-6">
                <CardHeader>
                  <CardTitle>Informations de Contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-yellow-600 mr-3 mt-1" />
                    <div>
                      <div className="font-semibold">Adresse</div>
                      <div className="text-gray-600">
                        Rue Belliard 40<br />
                        1040 Bruxelles, Belgique
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="w-5 h-5 text-yellow-600 mr-3 mt-1" />
                    <div>
                      <div className="font-semibold">Email</div>
                      <div className="text-gray-600">info@chauffeur.brussels</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="w-5 h-5 text-yellow-600 mr-3 mt-1" />
                    <div>
                      <div className="font-semibold">Téléphone</div>
                      <div className="text-gray-600">+32 2 552 09 05</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Clock className="w-5 h-5 text-yellow-600 mr-3 mt-1" />
                    <div>
                      <div className="font-semibold">Horaires</div>
                      <div className="text-gray-600">
                        Lun – Ven: 08:30 – 22:30<br />
                        Sam: 10:00 – 23:00<br />
                        Dim: 10:00 – 23:00
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div>
              <Card className="p-6">
                <CardHeader>
                  <CardTitle>Demande de Devis</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div>
                      <input 
                        type="text" 
                        placeholder="Nom" 
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-600 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <input 
                        type="email" 
                        placeholder="Email" 
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-600 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <textarea 
                        placeholder="Message" 
                        rows="4"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-600 focus:border-transparent"
                      ></textarea>
                    </div>
                    <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white">
                      Envoyer
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <img src="/logo-improved.png" alt="Chauffeur BXL" className="h-8 w-auto" />
              </div>
              <p className="text-gray-400 mb-4">
                Services de chauffeur privé en limousine et Minibus VTC à Bruxelles depuis 2005
              </p>
              <div className="flex space-x-4">
                <a 
                  href="https://www.facebook.com/chauffeurbruxelles" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-yellow-600 transition-colors"
                >
                  Facebook
                </a>
                <a 
                  href="https://mypages.be/chauffeurbruxelles" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-yellow-600 transition-colors"
                >
                  Mypages
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#services" className="hover:text-yellow-600 transition-colors">Transferts Aéroport</a></li>
                <li><a href="#services" className="hover:text-yellow-600 transition-colors">Excursions Touristiques</a></li>
                <li><a href="#services" className="hover:text-yellow-600 transition-colors">Événements Spéciaux</a></li>
                <li><a href="#services" className="hover:text-yellow-600 transition-colors">Transport d'Affaires</a></li>
                <li><a href="#services" className="hover:text-yellow-600 transition-colors">Service VIP</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-gray-400">
                <div>
                  <a href="tel:+3225520905" className="hover:text-yellow-600 transition-colors">
                    +32 2 552 09 05
                  </a>
                </div>
                <div>
                  <a href="mailto:info@chauffeur.brussels" className="hover:text-yellow-600 transition-colors">
                    info@chauffeur.brussels
                  </a>
                </div>
                <div>
                  <a 
                    href="https://maps.google.com/?q=Rue+Belliard+40,+1040+Bruxelles,+Belgium" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-yellow-600 transition-colors"
                  >
                    Rue Belliard 40, 1040 Bruxelles
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; Chauffeur Bruxelles 2005-2025 | Services de chauffeur privé en limousine et Minibus VTC à Bruxelles</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

