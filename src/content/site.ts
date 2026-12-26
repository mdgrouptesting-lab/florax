/**
 * Company details and page copy. Anything left as '' is hidden on the site, so
 * nothing false is ever shown. Fill these in with Florax's real details.
 */
export const site = {
  name: 'Florax',
  tagline: 'Pipe manufacturing',
  description:
    'Florax is a pipe manufacturer. Browse pipes, order online, apply for a dealership and follow our latest updates.',
  phone: '',
  email: '',
  address: '',
  hours: '',
  gstin: '',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Feed', href: '/feed' },
  { label: 'Become a Dealer', href: '/dealer' },
];

export const about = {
  intro:
    'Florax is a pipe manufacturing company. We make pipes and supply them directly to customers and through a growing network of dealers.',
  body: 'Our aim is simple: make buying pipes straightforward. You can see what we make, order the quantity you need online, and know the status of your order at every step.',
  values: [
    {
      title: 'Quality first',
      body: 'A pipe is hidden once it is installed, so it has to be right before it leaves us.',
    },
    {
      title: 'Clear pricing',
      body: 'Prices are shown per unit and your total is worked out before you pay.',
    },
    {
      title: 'Strong partnerships',
      body: 'Dealers are how we reach more places. We want long relationships, not one-time sales.',
    },
  ],
};
