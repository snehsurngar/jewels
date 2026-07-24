import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords }) => {
  const siteTitle = 'Jewels | Luxury Handcrafted Jewellery';
  const fullTitle = title ? `${title} | Jewels` : siteTitle;
  const metaDescription =
    description ||
    'Discover exquisite handcrafted jewellery collection. Premium gold, silver, platinum & diamond pieces.';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
    </Helmet>
  );
};

export default SEO;
