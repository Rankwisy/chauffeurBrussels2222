import React from 'react'
import { Button } from './components/ui/button'
import { Badge } from './components/ui/badge'
import { Phone, Mail, MapPin, Clock, CheckCircle, Users, Wifi, Coffee, Shield, Car } from 'lucide-react'

const LocationBusPage = () => {
  const busTypes = [
    {
      id: 'bus-60',
      name: 'Cars 60 places',
      capacity: '50+',
      price: 'À partir de 600€',
      ideal: 'Écoles, événements',
      image: '/mercedes_luxury_van_sunset.png',
      features: ['DVD', 'Climatisation', 'Sièges inclinables', 'Ceintures de sécurité', 'Machines à café', 'Wc', 'Frigo']
    },
    {
      id: 'bus-50',
      name: 'Cars 50 places',
      capacity: '40-50',
      price: 'À partir de 500€',
      ideal: 'Groupes moyens, excursions',
      image: '/mercedes_minibus_van.jpeg',
      features: ['DVD', 'Climatisation', 'Sièges inclinables', 'Ceintures de sécurité', 'Machines à café', 'Wc', 'Frigo']
    },
    {
      id: 'bus-30',
      name: 'Cars 30 places',
      capacity: '20-30',
      price: 'À partir de 400€',
      ideal: 'Petits groupes, transferts',
      image: '/mercedes_berline_s_class.jpeg',
      features: ['DVD', 'Climatisation', 'Sièges inclinables', 'Ceintures de sécurité', 'Machines à café', 'Wc', 'Frigo']
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img src="/logo.png" alt="Chauffeur BXL" className="h-10 w-auto" />
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="/" className="text-gray-700 hover:text-yellow-600 transition-colors">Accueil</a>
              <a href="/#services" className="text-gray-700 hover:text-yellow-600 transition-colors">Services</a>
              <a href="/#flotte" className="text-gray-700 hover:text-yellow-600 transition-colors">Flotte</a>
              <a href="/location-bus-et-minibus" className="text-yellow-600 font-semibold">Location Bus</a>
              <a href="/#contact" className="text-gray-700 hover:text-yellow-600 transition-colors">Contact</a>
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
      <section className="relative bg-gray-900 text-white py-24" style={{
        backgroundImage: 'url(/hero-background.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-yellow-400">
            Location bus bruxelles
          </h1>
          <p className="text-xl mb-8 max-w-4xl mx-auto">
            Découvrez les Meilleures Offres de Location d'Autocar à Bruxelles pour Vos Voyages en Groupe
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Organiser un voyage en groupe à Bruxelles relève parfois du défi logistique. Entre la coordination des horaires, 
              le confort des participants et la gestion des coûts, la location d'un autocar s'impose comme la solution optimale. 
              Que ce soit pour un événement d'entreprise, une sortie scolaire ou des vacances en famille, Bruxelles regorge de 
              prestataires spécialisés. Dans ce guide complet, nous vous révélons comment choisir l'offre idéale et transformer 
              votre voyage en une expérience fluide et mémorable.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Pourquoi Louer un Autocar à Bruxelles ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-lg">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Confort Optimal</h3>
              <p className="text-gray-600">Sièges ergonomiques, Wi-Fi et climatisation pour un voyage agréable</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-lg">
              <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Sécurité Renforcée</h3>
              <p className="text-gray-600">Chauffeurs certifiés et véhicules inspectés mensuellement</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-lg">
              <Users className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Économies Substantielles</h3>
              <p className="text-gray-600">Jusqu'à 40% moins cher que le train pour les groupes</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Nos Tarifs</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
              <thead className="bg-yellow-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Type d'Autocar</th>
                  <th className="px-6 py-4 text-left">Capacité</th>
                  <th className="px-6 py-4 text-left">Budget Journalier</th>
                  <th className="px-6 py-4 text-left">Idéal pour</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="px-6 py-4 font-semibold">Grand Autocar</td>
                  <td className="px-6 py-4">50+</td>
                  <td className="px-6 py-4 text-yellow-600 font-semibold">À partir de 600€</td>
                  <td className="px-6 py-4">Écoles, événements</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="px-6 py-4 font-semibold">Minibus</td>
                  <td className="px-6 py-4">8–20</td>
                  <td className="px-6 py-4 text-yellow-600 font-semibold">À partir de 200€</td>
                  <td className="px-6 py-4">Transferts, petits groupes</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold">Luxe</td>
                  <td className="px-6 py-4">30</td>
                  <td className="px-6 py-4 text-yellow-600 font-semibold">À partir de 900€</td>
                  <td className="px-6 py-4">Mariages, entreprises</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Notre Flotte d'Autocars</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {busTypes.map((bus) => (
              <div key={bus.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img 
                  src={bus.image} 
                  alt={bus.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-yellow-600 mb-2">{bus.name}</h3>
                  <p className="text-gray-600 mb-4">{bus.ideal}</p>
                  <div className="mb-4">
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                      {bus.capacity} passagers
                    </Badge>
                  </div>
                  <div className="mb-4">
                    <p className="font-semibold text-lg text-gray-900">{bus.price}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900">Équipements inclus:</h4>
                    <div className="grid grid-cols-2 gap-1 text-sm text-gray-600">
                      {bus.features.map((feature, index) => (
                        <div key={index} className="flex items-center">
                          <CheckCircle className="w-3 h-3 text-green-500 mr-1" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Description */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8">Avec Chauffeur Bruxelles, on voyage tranquille</h2>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto mb-8">
            Chauffeur Bruxelles société d'autocar Bruxelles (Belgique) met à votre disposition une gamme d'autocar, 
            Bus et Minibus adaptée à tout type de déplacements qui répondent parfaitement à vos besoins au départ de 
            toute la Belgique. Faites appel à notre entreprise pour vos voyages en Belgique ou en Europe.
          </p>
          <div className="bg-yellow-600 text-white p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Vous cherchez une location de bus, minibus ou voiture avec chauffeur à Bruxelles ?</h3>
            <p className="mb-6">Contactez nous pour recevoir des renseignements sur les moyens de paiement, sur le tarif d'une course, sur le nombre de passagers autorisés</p>
            <a href="tel:+3225520905">
              <Button size="lg" className="bg-white text-yellow-600 hover:bg-gray-100">
                <Phone className="w-5 h-5 mr-2" />
                +32 2 552 09 05
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8">Demandez vos devis pour trouver votre transporteur au meilleur prix</h2>
          <p className="text-lg text-gray-700 mb-8">
            Si vous êtes à la recherche d'un autocar bus, minibus pour une visite, excursion et voyage de groupe en Belgique ou en Europe
          </p>
          <a href="/#contact">
            <Button size="lg" className="bg-yellow-600 hover:bg-yellow-700 text-white">
              RÉSERVER EN LIGNE
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <img src="/logo.png" alt="Chauffeur BXL" className="h-8 w-auto filter brightness-0 invert" />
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
                <li><a href="/#services" className="hover:text-yellow-600 transition-colors">Transferts Aéroport</a></li>
                <li><a href="/#services" className="hover:text-yellow-600 transition-colors">Excursions Touristiques</a></li>
                <li><a href="/#services" className="hover:text-yellow-600 transition-colors">Événements Spéciaux</a></li>
                <li><a href="/location-bus-et-minibus" className="hover:text-yellow-600 transition-colors">Location Bus et Minibus</a></li>
                <li><a href="/#services" className="hover:text-yellow-600 transition-colors">Service VIP</a></li>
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

export default LocationBusPage

