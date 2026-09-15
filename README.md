# 드래그 한영 번역기

> Chrome Web Store 공개 배포 전 필요한 보안 작업은 [SECURITY_REVIEW.md](SECURITY_REVIEW.md)를 확인하세요.

웹페이지에서 영어 텍스트를 선택하면 선택 영역 근처에 한국어 번역 팝업을 표시하는 Chrome 확장 프로그램입니다.

## 현재 단계

- Manifest V3 기본 구성
- 영어 텍스트 선택 감지
- Shadow DOM 기반 팝업
- 화면 경계에 맞춘 팝업 위치 보정
- 바깥 클릭, 스크롤, `Esc`로 닫기
- 번역 API 연결 전 샘플 메시지 표시

## Chrome에서 테스트하기

1. 주소창에 `chrome://extensions`를 입력합니다.
2. 오른쪽 위의 **개발자 모드**를 켭니다.
3. **압축해제된 확장 프로그램을 로드합니다**를 누릅니다.
4. `C:\drag-translate-extension` 폴더를 선택합니다.
5. 일반 웹페이지를 새로고침하고 영어 문장을 드래그합니다.

Chrome 내부 페이지와 Chrome 웹 스토어 페이지에서는 콘텐츠 스크립트가 실행되지 않습니다.


