
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useI18n } from '@/contexts/I18nContext';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  article?: boolean;
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  canonicalUrl?: string;
  noindex?: boolean;
  nofollow?: boolean;
  structuredData?: Record<string, any>;
}

const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  keywords = [],
  image = '/og-image.png',
  article = false,
  author = 'LegalFlow',
  publishedTime,
  modifiedTime,
  canonicalUrl,
  noindex = false,
  nofollow = false,
  structuredData
}) => {
  const location = useLocation();
  const { locale, t } = useI18n();
  
  const baseUrl = 'https://legalflow.com';
  const currentUrl = canonicalUrl || `${baseUrl}${location.pathname}`;
  
  // Default SEO values based on locale
  const defaultTitle = t('seo.default.title') || 'LegalFlow - Servicios Jurídicos Digitales';
  const defaultDescription = t('seo.default.description') || 'Plataforma integral de servicios jurídicos digitales. Automatización, consultoría especializada y soluciones legales avanzadas.';
  const defaultKeywords = [
    'servicios jurídicos',
    'abogados digitales',
    'asesoría legal',
    'documentos legales',
    'firma digital',
    'trámites online',
    'consultoría jurídica',
    'automatización legal'
  ];

  const finalTitle = title ? `${title} | LegalFlow` : defaultTitle;
  const finalDescription = description || defaultDescription;
  const finalKeywords = [...keywords, ...defaultKeywords].slice(0, 15);
  const finalImage = image.startsWith('http') ? image : `${baseUrl}${image}`;

  // Generate structured data
  const generateStructuredData = () => {
    const baseStructuredData = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'LegalFlow',
      url: baseUrl,
      logo: `${baseUrl}/icons/icon-512x512.png`,
      description: finalDescription,
      foundingDate: '2024',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+34-900-123-456',
        contactType: 'customer service',
        email: 'info@legalflow.com',
        availableLanguage: ['Spanish', 'English', 'Portuguese', 'French']
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Calle Principal 123',
        addressLocality: 'Madrid',
        postalCode: '28001',
        addressCountry: 'ES'
      },
      sameAs: [
        'https://linkedin.com/company/legalflow',
        'https://twitter.com/legalflow',
        'https://facebook.com/legalflow'
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Servicios Jurídicos',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Consultoría Jurídica Digital',
              description: 'Asesoramiento legal especializado online'
            }
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Gestión de Documentos Legales',
              description: 'Automatización y digitalización de documentos'
            }
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Firma Digital Certificada',
              description: 'Firma electrónica con validez legal'
            }
          }
        ]
      }
    };

    if (article) {
      return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description: finalDescription,
        image: finalImage,
        author: {
          '@type': 'Organization',
          name: author
        },
        publisher: {
          '@type': 'Organization',
          name: 'LegalFlow',
          logo: {
            '@type': 'ImageObject',
            url: `${baseUrl}/icons/icon-512x512.png`
          }
        },
        datePublished: publishedTime,
        dateModified: modifiedTime || publishedTime,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': currentUrl
        }
      };
    }

    return structuredData || baseStructuredData;
  };

  // Generate breadcrumb structured data
  const generateBreadcrumbData = () => {
    const pathSegments = location.pathname.split('/').filter(Boolean);
    if (pathSegments.length === 0) return null;

    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: baseUrl
      }
    ];

    let currentPath = '';
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: index + 2,
        name: segment.charAt(0).toUpperCase() + segment.slice(1),
        item: `${baseUrl}${currentPath}`
      });
    });

    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems
    };
  };

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      <meta name="keywords" content={finalKeywords.join(', ')} />
      <meta name="author" content={author} />
      <meta name="language" content={locale} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={currentUrl} />
      
      {/* Robots Meta Tags */}
      <meta 
        name="robots" 
        content={`${noindex ? 'noindex' : 'index'}, ${nofollow ? 'nofollow' : 'follow'}`} 
      />
      
      {/* Open Graph Tags */}
      <meta property="og:type" content={article ? 'article' : 'website'} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:image" content={finalImage} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:site_name" content="LegalFlow" />
      <meta property="og:locale" content={locale === 'es' ? 'es_ES' : locale === 'en' ? 'en_US' : locale === 'pt' ? 'pt_BR' : 'fr_FR'} />
      
      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={finalImage} />
      <meta name="twitter:site" content="@legalflow" />
      <meta name="twitter:creator" content="@legalflow" />
      
      {/* Article specific meta tags */}
      {article && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {article && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {article && author && (
        <meta property="article:author" content={author} />
      )}
      
      {/* Mobile and viewport */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="format-detection" content="telephone=no" />
      
      {/* PWA Tags */}
      <meta name="application-name" content="LegalFlow" />
      <meta name="apple-mobile-web-app-title" content="LegalFlow" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="mobile-web-app-capable" content="yes" />
      
      {/* Security Headers */}
      <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
      <meta httpEquiv="X-Frame-Options" content="DENY" />
      <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(generateStructuredData())}
      </script>
      
      {/* Breadcrumb Structured Data */}
      {generateBreadcrumbData() && (
        <script type="application/ld+json">
          {JSON.stringify(generateBreadcrumbData())}
        </script>
      )}
      
      {/* Alternate Language Tags */}
      <link rel="alternate" hrefLang="es" href={`${baseUrl}${location.pathname}`} />
      <link rel="alternate" hrefLang="en" href={`${baseUrl}/en${location.pathname}`} />
      <link rel="alternate" hrefLang="pt" href={`${baseUrl}/pt${location.pathname}`} />
      <link rel="alternate" hrefLang="fr" href={`${baseUrl}/fr${location.pathname}`} />
      <link rel="alternate" hrefLang="x-default" href={`${baseUrl}${location.pathname}`} />
    </Helmet>
  );
};

export default SEOHead;
