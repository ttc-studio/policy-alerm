# 커스텀 도메인 연결 절차

웹 코드의 주소(canonical·사이트맵·공유 링크·구조화 데이터)는 모두 `NEXT_PUBLIC_SITE_URL` 하나를 따른다.
도메인을 산 뒤 아래 순서로 진행한다. **3번은 1번의 인증서가 발급된 다음에** 한다(먼저 하면 열리지 않는 주소가 검색엔진에 나간다).

1. **Firebase Hosting**: 콘솔 → Hosting → 맞춤 도메인 추가 → 안내된 TXT·A 레코드를 도메인 구입처 DNS에 등록.
   `www`도 추가해 대표 도메인으로 리디렉션. 상태가 "연결됨"이 될 때까지 대기(인증서 발급 포함, 최대 24시간).
2. **로그인**: Firebase 콘솔 → Authentication → 설정 → 승인된 도메인에 새 도메인 추가. 빠지면 웹 로그인이 실패한다.
3. **주소 전환**: `gh variable set NEXT_PUBLIC_SITE_URL --body "https://새도메인" --repo ttc-studio/policy-alerm`
   후 `gh workflow run web-deploy.yml`. 로컬 `.env.local`도 같은 값으로 바꾼다.
4. **확인**: 새 도메인에서 홈·정책 상세·로그인, `/sitemap.xml`, `/app-ads.txt`, `/.well-known/assetlinks.json`이 열리는지 본다.
5. **검색엔진**: 구글 서치 콘솔·네이버 서치어드바이저에 새 도메인을 등록하고 사이트맵을 제출한다.
   `policy-alerm.web.app`은 계속 열리지만 canonical이 새 도메인을 가리켜 검색 평가가 옮겨 간다.
6. **AdSense**: 사이트 목록에 새 도메인을 추가한다.
7. **Android 앱**(다음 업데이트 때): `AndroidManifest.xml` 의 App Links host 에 새 도메인을 **추가**하고
   (기존 host 는 이미 공유된 링크 때문에 남긴다), `DetailScreen.kt` 의 `WEB_BASE` 를 바꾼다.
