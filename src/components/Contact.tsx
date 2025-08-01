import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Users, DollarSign, TrendingUp } from 'lucide-react';

interface ContactProps {
  language: 'en' | 'de';
}

const Contact: React.FC<ContactProps> = ({ language }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    type: 'general'
  });

  const content = {
    en: {
      title: 'Get in Touch',
      subtitle: 'Ready to protect your family or invest in the future?',
      description: 'Whether you\'re looking to protect your family from scams or interested in partnering with us, we\'d love to hear from you.',
      contactInfo: {
        title: 'Contact Information',
        address: 'Berlin, Germany',
        phone: '+49 (0) 123 456 789',
        email: 'hello@fenexa.io',
        hours: 'Mon-Fri: 9:00 AM - 6:00 PM CET'
      },
      investorSection: {
        title: 'For Investors & Partners',
        subtitle: 'Join the cybersecurity revolution',
        description: 'We\'re seeking strategic partners and investors who share our vision. Get exclusive access to our pitch deck and financial projections.',
        benefits: [
          'Exclusive pitch deck access',
          'Financial projections & metrics',
          'Product roadmap preview',
          'Direct founder meetings'
        ],
        cta: 'Request Investor Package'
      },
      form: {
        title: 'Send us a Message',
        name: 'Full Name',
        email: 'Email Address',
        company: 'Company (Optional)',
        message: 'Message',
        type: 'Inquiry Type',
        types: [
          { value: 'general', label: 'General Inquiry' },
          { value: 'support', label: 'Technical Support' },
          { value: 'partnership', label: 'Partnership' },
          { value: 'investment', label: 'Investment' }
        ],
        submit: 'Send Message',
        placeholder: 'Tell us how we can help...'
      }
    },
    de: {
      title: 'Kontakt aufnehmen',
      subtitle: 'Bereit, Ihre Familie zu schützen oder in die Zukunft zu investieren?',
      description: 'Egal, ob Sie Ihre Familie vor Betrug schützen möchten oder an einer Partnerschaft interessiert sind - wir freuen uns von Ihnen zu hören.',
      contactInfo: {
        title: 'Kontaktinformationen',
        address: 'Berlin, Deutschland',
        phone: '+49 (0) 123 456 789',
        email: 'hello@fenexa.io',
        hours: 'Mo-Fr: 9:00 - 18:00 Uhr CET'
      },
      investorSection: {
        title: 'Für Investoren & Partner',
        subtitle: 'Schließen Sie sich der Cybersicherheitsrevolution an',
        description: 'Wir suchen strategische Partner und Investoren, die unsere Vision teilen. Erhalten Sie exklusiven Zugang zu unserem Pitch Deck und Finanzprognosen.',
        benefits: [
          'Exklusiver Pitch Deck Zugang',
          'Finanzprognosen & Metriken',
          'Produkt-Roadmap Vorschau',
          'Direkte Gründer-Meetings'
        ],
        cta: 'Investor-Paket anfordern'
      },
      form: {
        title: 'Senden Sie uns eine Nachricht',
        name: 'Vollständiger Name',
        email: 'E-Mail-Adresse',
        company: 'Unternehmen (Optional)',
        message: 'Nachricht',
        type: 'Anfragetyp',
        types: [
          { value: 'general', label: 'Allgemeine Anfrage' },
          { value: 'support', label: 'Technischer Support' },
          { value: 'partnership', label: 'Partnerschaft' },
          { value: 'investment', label: 'Investition' }
        ],
        submit: 'Nachricht senden',
        placeholder: 'Erzählen Sie uns, wie wir helfen können...'
      }
    }
  };

  const t = content[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t.title}
          </h2>
          <p className="text-xl text-blue-600 mb-8">
            {t.subtitle}
          </p>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            {t.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {t.contactInfo.title}
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Address</h4>
                    <p className="text-gray-600">{t.contactInfo.address}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Phone</h4>
                    <p className="text-gray-600">{t.contactInfo.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Email</h4>
                    <p className="text-gray-600">{t.contactInfo.email}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Business Hours</h4>
                    <p className="text-gray-600">{t.contactInfo.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Investor Section */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <DollarSign className="h-8 w-8 mr-3" />
                <h3 className="text-2xl font-bold">{t.investorSection.title}</h3>
              </div>
              
              <p className="text-blue-100 mb-6">
                {t.investorSection.description}
              </p>
              
              <div className="space-y-3 mb-6">
                {t.investorSection.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-blue-100">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <button className="w-full bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                {t.investorSection.cta}
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {t.form.title}
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.form.name}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.form.email}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.form.company}
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.form.type}
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {t.form.types.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.form.message}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder={t.form.placeholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  {t.form.submit}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;