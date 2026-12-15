# 글깃 · Geulgit

SillyTavern에서 한 메시지 안의 문구를 선택해 PNG 카드로 저장하는 확장 프로그램입니다. 카드에 화자 이름과 시간을 따로 추가하지 않습니다.

## 설치

1. SillyTavern에서 **확장 프로그램 → 확장 프로그램 설치**를 엽니다.
2. 아래 주소를 붙여 넣고 설치합니다.

   `https://github.com/MONITOR090/geulgit`

3. 채팅 화면을 새로고침합니다.

## 사용법

대화 본문에서 원하는 문장을 드래그하거나 휴대폰에서 길게 눌러 선택한 뒤 **발췌하기**를 누르세요. 달빛 호수, 복숭아빛 노을, 안개 숲, 오래된 편지 중 하나를 고르고 글꼴, 정렬, 크기와 비율을 조절한 뒤 **PNG 저장**을 누르세요.

글이 길면 자동 높이를 선택하거나 여러 장으로 나눠 주세요. 글꼴은 기기에 따라 달라집니다. 이미지 생성은 브라우저 안에서 이루어지며 이 확장 프로그램은 선택한 문구를 외부로 전송하지 않습니다.

## 1.1.0 꾸미기

- 글자 크기는 저장 이미지 기준 20~120px입니다. 슬라이더를 움직이거나 숫자를 입력하세요.
- 벚꽃 편지, 한밤의 은하, 민트 소다, 흑백 필름을 포함한 테마 8종을 제공합니다.
- 배경은 테마 그림, 그라데이션, 단색, 모눈종이 중 선택할 수 있습니다. 배경색은 그라데이션의 시작 색이나 종이 색을 바꿉니다.
- 글자색과 배경색은 직접 지정할 수 있습니다. 테마를 바꾸거나 **테마색 복원**을 누르면 해당 테마의 기본 색으로 돌아갑니다.

### 포함 글꼴

아래 Google Fonts 원본 글꼴은 SIL Open Font License 1.1에 따라 배포하며 상업용 이미지 제작에 사용할 수 있습니다. 기기 기본 명조와 고딕은 별도입니다.

| 글꼴 | 원본 및 라이선스 |
| --- | --- |
| 나눔명조 | [Google Fonts](https://github.com/google/fonts/tree/main/ofl/nanummyeongjo) · [OFL](fonts/nanummyeongjo-OFL.txt) |
| 고운돋움 | [Google Fonts](https://github.com/google/fonts/tree/main/ofl/gowundodum) · [OFL](fonts/gowundodum-OFL.txt) |
| 개구쟁이 | [Google Fonts](https://github.com/google/fonts/tree/main/ofl/gaegu) · [OFL](fonts/gaegu-OFL.txt) |
| 검은고딕 | [Google Fonts](https://github.com/google/fonts/tree/main/ofl/blackhansans) · [OFL](fonts/blackhansans-OFL.txt) |

## 1.2.0 페르소나 이름 가리기

발췌 카드 설정창의 **페르소나 이름**에서 **가리기** 또는 **안 가리기**를 선택하세요. 기본값은 안 가리기입니다. 같은 브라우저와 사이트에서 선택 상태만 기억합니다.

가리기를 켜면 현재 페르소나 이름과 `{user}`, `{{user}}`를 미리보기와 PNG에서 ○○로 바꿉니다. 원본 대화는 그대로 유지됩니다. 별명이나 이전 이름은 쉼표로 구분해 추가하세요. 추가 입력은 창을 닫으면 지워집니다.

대소문자를 구분하지 않고 단어 안의 일치 부분도 바꿉니다. 띄어쓰기나 표기가 다른 이름은 남을 수 있으니 공유 전에 미리보기를 확인하세요.
