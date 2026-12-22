const origin = 'https://www.acefluento.com'
const image = origin + '/og-image.png'

export function marketingHead(path: string, title: string, description: string) {
  const url = origin + path
  return {
    title,
    link: [{ hid: 'canonical', rel: 'canonical', href: url }],
    meta: [
      { hid: 'description', name: 'description', content: description },
      {
        hid: 'robots',
        name: 'robots',
        content: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
      },
      { hid: 'og:title', property: 'og:title', content: title },
      { hid: 'og:description', property: 'og:description', content: description },
      { hid: 'og:url', property: 'og:url', content: url },
      { hid: 'og:image', property: 'og:image', content: image },
      { hid: 'og:image:width', property: 'og:image:width', content: '1200' },
      { hid: 'og:image:height', property: 'og:image:height', content: '630' },
      { hid: 'twitter:title', name: 'twitter:title', content: title },
      { hid: 'twitter:description', name: 'twitter:description', content: description },
      { hid: 'twitter:image', name: 'twitter:image', content: image },
    ],
  }
}
