/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://portfolio.imogo.org',
  generateRobotsTxt: true,
  changefreq: 'monthly',
  priority: 0.7,
  exclude: ['/admin', '/admin/*'],
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/', disallow: ['/admin'] },
    ],
  },
}
