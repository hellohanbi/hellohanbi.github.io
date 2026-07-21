interface SiteConfig {
  author: string
  title: string
  description: string
  lang: string
  ogLocale: string
  shareMessage: string
}

export const siteConfig: SiteConfig = {
  author: 'Hanbin Kim', // Site author
  title: 'hellohanbi.dev', // Site title.
  description:
    '개발하면서 배운 것들을 기록하는 공부 + 포트폴리오 블로그. 파이썬과 타입스크립트를 주로 다룹니다.', // Description to display in the meta tags
  lang: 'ko',
  ogLocale: 'ko_KR',
  shareMessage: '이 글 공유하기', // Message to share a post on social media
}
