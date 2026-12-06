# 플랜믹스 (PlanMix) — AI·OTT 구독료 계산기

ChatGPT·클로드·제미나이 같은 AI 서비스와 넷플릭스·티빙·쿠팡 와우 같은 OTT·멤버십 구독료를
한 화면에서 비교하고, 내 사용량에 맞는 조합을 추천하는 무료 계산기입니다.
한국어·영어·일본어·중국어 4개 언어를 지원합니다.

**웹사이트: <https://aiplanmix.app>**

## 기능

- **AI 서비스 23종 · OTT·멤버십 10종** 요금제 비교 (월·연 요금, 원화 환산)
- **구독 조합 계산기**: 고른 요금제의 월 합계와 연간 지출, 4개 통화(원·달러·엔·위안) 환산
- **요금제 추천 퀴즈**: AI 전용 / OTT 전용 / 둘 다 — 3갈래 분기로 조합 제안
- **구독 영수증 카드**: 내 조합을 이미지로 저장해 공유
- **해지 직링크**: 서비스별 공식 해지·구독 관리 페이지 바로가기
- 비교 가이드: [ChatGPT vs 클로드 vs 제미나이](https://aiplanmix.app/guides/chatgpt-claude-gemini/), [넷플릭스·티빙·디즈니+·쿠팡플레이](https://aiplanmix.app/guides/netflix-tving-disney-coupangplay/), [배민클럽 vs 쿠팡 와우](https://aiplanmix.app/guides/baemin-club-vs-coupang-wow/)

## 기술

정적 HTML·CSS·Vanilla JS, GitHub Pages + 커스텀 도메인 `aiplanmix.app`.
언어별 페이지는 `hreflang`(ko·en·ja·zh-CN·x-default)로 연결되어 있습니다.

## 함께 쓰는 사이트

- [머니체크 (MoneyCheck)](https://moneycheck.pro) — 알바·월급·실업급여·퇴직금·지원금 계산기
