# hellohanbi.dev

**개발 포트폴리오 블로그.** 공부하고 만든 것을 기록하고, 그 기록이 그대로
포트폴리오가 되는 것을 목표로 합니다. [Astro](https://astro.build) 기반이며
GitHub Pages에 정적 배포됩니다. 한국어(기본) / 영어 2개 언어를 지원합니다.

라이브: <https://hellohanbi.github.io/>

## 저장소 구성

이 저장소가 담는 것은 **블로그 자체의 구현과 글**입니다.

| 경로 | 내용 |
|---|---|
| `src/` | 블로그 구현 (레이아웃, 컴포넌트, i18n, 사이트 설정) |
| `src/data/blog/` | 발행된 글 |
| `.github/workflows/` | `main` push 시 빌드 → Pages 배포 |
| `hanbis/` | **커밋되지 않음.** 작성자 로컬 전용 작업 공간(작업 규칙·초안·개인 노트) |

## 로컬 개발

```bash
npm install        # 의존성 설치 (로컬 node_modules 에만)
npm run dev        # http://localhost:4321 (포트 고정)
npm run build      # astro check + 빌드 + Pagefind 검색 인덱스 → dist/
npm run preview    # 빌드 결과 미리보기
```

> 개발 서버 포트는 `astro.config.ts`에서 **4321**로 고정되어 있고 localhost에만
> 바인딩됩니다. 같은 머신의 다른 dev 서버(예: 5173)와 충돌하지 않습니다.

## 글 추가

`src/data/blog/<연도>/<날짜>/<슬러그>/index.mdx` 형식으로 글과 이미지를 함께 둡니다.
frontmatter는 기존 예시 글(`src/data/blog/...`)을 참고하세요
(`title`, `description`, `pubDate`, `heroImage`, `tags`).

## 다국어 (i18n)

- 기본 언어는 **한국어**(루트 `/`), 영어는 `/en` 경로입니다.
- UI 문자열: `src/i18n/ko.json`, `src/i18n/en.json`
- 언어를 추가/변경하려면 `src/i18n/ui.ts`와 `astro.config.ts`의 `i18n`/`sitemap` 설정,
  그리고 `src/pages/<lang>/` 폴더를 함께 손봅니다.

## 댓글 (선택)

Giscus(GitHub Discussions 기반)는 `src/components/Comments.astro`에 준비돼 있으나
**기본 비활성**입니다. https://giscus.app 에서 본인 레포로 `repo-id`·`category-id`를
발급받아 채우고, 레포의 Discussions를 켜면 활성화됩니다.

## 배포

- `main`에 push하면 `.github/workflows/deploy.yml`이 빌드 후 Pages에 배포합니다.
- **사용자 페이지**(`hellohanbi.github.io`)로 서비스하려면 GitHub 레포 이름이
  정확히 `hellohanbi.github.io`여야 합니다.
- 레포 Settings → Pages → Source를 **GitHub Actions**로 설정하세요.

## 크레딧 / 라이선스

이 블로그는 [Nano Blog](https://github.com/gaomingzhao666/nano-blog) 테마
(© Nano / Gaomingzhao)를 기반으로 합니다. 원 테마는 **GPL-3.0** 라이선스이며,
파생물인 이 저장소도 동일하게 **GPL-3.0**을 따릅니다. 원본 `LICENSE` 파일과
저작자 표기를 보존합니다. (블로그에 게시하는 글·이미지 등 콘텐츠 저작권은 작성자에게 있습니다.)
