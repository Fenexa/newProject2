import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Eye, EyeOff } from 'lucide-react';

interface ContactProps {
  language: 'en' | 'de';
}

const Contact: React.FC<ContactProps> = ({ language }) => {
  const [showEmail, setShowEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const content = {
    en: {
      title: 'Get in Touch',
      subtitle: 'Ready to secure your digital world?',
      description: 'Contact our team for more information about SafeConnect or to discuss partnership opportunities.',
      form: {
        name: 'Full Name',
        email: 'Email Address',
        subject: 'Subject',
        message: 'Message',
        send: 'Send Message'
      },
      contact: {
        email: 'Email Us',
        phone: 'Call Us',
        address: 'Visit Us',
        revealEmail: 'Click to reveal email',
        emailAddress: 'contact@fenexa.com'
      },
      address: {
        street: 'Musterstraße 123',
        city: '10115 Berlin, Germany'
      }
    },
    de: {
      title: 'Kontakt aufnehmen',
      subtitle: 'Bereit, Ihre digitale Welt zu sichern?',
      description: 'Kontaktieren Sie unser Team für weitere Informationen über SafeConnect oder um Partnerschaftsmöglichkeiten zu besprechen.',
      form: {
        name: 'Vollständiger Name',
        email: 'E-Mail-Adresse',
        subject: 'Betreff',
        message: 'Nachricht',
        send: 'Nachricht senden'
      },
      contact: {
        email: 'E-Mail senden',
        phone: 'Anrufen',
        address: 'Besuchen Sie uns',
        revealEmail: 'Klicken Sie, um E-Mail anzuzeigen',
        emailAddress: 'kontakt@fenexa.com'
      },
      address: {
        street: 'Musterstraße 123',
        city: '10115 Berlin, Deutschland'
      }
    }
  };

  const t = content[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {language === 'en' ? 'Contact Information' : 'Kontaktinformationen'}
            </h3>

            {/* Email */}
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <Mail className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {t.contact.email}
                </h4>
                {!showEmail ? (
                  <button
                    onClick={() => setShowEmail(true)}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <Eye className="h-4 w-4" />
                    <span>{t.contact.revealEmail}</span>
                  </button>
                ) : (
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-600">{t.contact.emailAddress}</span>
                    <button
                      onClick={() => setShowEmail(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <EyeOff className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <Phone className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {t.contact.phone}
                </h4>
                <p className="text-gray-600">+49 (0) 123 456 789</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {t.contact.address}
                </h4>
                <p className="text-gray-600">
                  {t.address.street}<br />
                  {t.address.city}
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  {t.form.name}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  {t.form.email}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  required
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  {t.form.subject}
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  {t.form.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Send className="h-5 w-5" />
                <span>{t.form.send}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;