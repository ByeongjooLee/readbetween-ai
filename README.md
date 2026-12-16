# 행간, AI  ·  ReadBetween

[행간, AI](https://readbetween.kr) · [논문과 연구 동향](https://readbetween.kr/#trends) · [연구자가 고른 한 편](https://readbetween.kr/#picks) · [오늘의 브리핑](https://readbetween.kr/#today)

**어떤 논문이 함께 읽히고, 한 연구의 방법은 다음 연구에서 어떻게 쓰일까?**  
행간, AI는 AI와 디지털인문학 연구를 한국어로 소개합니다. 이 저장소에서는 독자가 논문의 서지와 심사 근거를 찾고, 인용 관계를 직접 분석할 수 있도록 공개 데이터를 정리합니다.

## 자료를 바로 살펴보려면

[서지 색인 1,008건](papers-index.csv) · [학술지별 연도별 집계](journal-years.csv) · [인용 관계 189건](internal.csv) · [원자료 전체 ZIP](https://readbetween.kr/research/readbetween-2026-12-15.zip)

2026년 12월 14일까지 수집한 학술지 5종의 선별 표본입니다. 해외 학술지는 2023년부터, 국내 『디지털인문학』은 2024년부터 포함했습니다. 매일 바뀌는 브리핑과 별도로 관리하는 자료입니다.

| 학술지 | 서지 건수 |
| --- | ---: |
| Digital Scholarship in the Humanities | 510 |
| Journal of Open Humanities Data | 332 |
| Journal of Cultural Analytics | 83 |
| International Journal of Humanities and Arts Computing | 57 |
| 디지털인문학 | 26 |
| **합계** | **1,008** |

## 인용 관계를 읽는 방법

1. Gephi에서 [papers-index.csv](papers-index.csv)를 노드로, [internal.csv](internal.csv)를 방향이 있는 간선으로 불러옵니다. Id는 DOI이고 화살표는 인용한 글에서 인용된 글로 향합니다.
2. 두 글 모두 동료심사 근거가 있는 관계만 보려면 both_review_supported가 1인 127건을 선택합니다.
3. [인용 맥락 14건](contexts.csv)에서 실제 용례를 살펴보세요. 본문까지 확인한 사례는 13건이고 참고문헌만 확인한 사례가 1건입니다. 같은 문헌을 인용해도 연구자가 서로 다른 결론에 도달할 수 있습니다. 인용만으로 학맥이나 지적 영향을 단정하기 어렵습니다.

| 파일 | 내용 |
| --- | --- |
| [common.csv](common.csv) · [common-links.csv](common-links.csv) | 여러 글이 참고한 문헌 65건과 인용 관계 472건 |
| [notes.csv](notes.csv) | 서지와 날짜, 인용 수를 대조하며 남긴 주의 사항 |
| [guide.txt](guide.txt) | 전체 ZIP에 포함된 자료의 항목별 설명과 원출처 |
| [metrics.ts](metrics.ts) · [review.ts](review.ts) | 사이트에서 쓰는 주제·인용 지표 계산 코드와 브리핑의 심사 상태 분류 코드 |
| [verify.py](verify.py) | 저장소의 DOI 중복, 학술지·연도별 집계, 인용 연결과 심사 분류 일치 여부 검사 |

## 심사와 피인용 수

- reviewed 800건은 학술지 심사 규정과 게재 유형 등을 대조해 분류했습니다. 개별 심사 보고서까지 열람한 것은 아닙니다. unknown 150건은 심사 여부를 확인하지 못한 글이고, other 58건은 서평·편집글·인터뷰 등입니다.
- Crossref 피인용 수는 2026년 12월 15일, KCI는 12월 14일 AccessON 연동 기준입니다. 빈칸은 미확인입니다. 두 기관의 수치를 더하지 않습니다. 주제별 출판 빈도와 개별 논문의 피인용 수는 서로 다른 지표입니다.
- ai_title_ko는 탐색을 돕기 위해 AI가 번역한 제목입니다. 인용할 때에는 원제와 저자, DOI를 확인해 주세요.

[상세 서지 CSV](https://readbetween.kr/research/papers.csv)에는 저자, 발행일, 게재 유형, 심사 근거 링크가 있습니다. 전체 ZIP에는 저자 표기 2,648건과 표본 밖 문헌을 포함한 DOI 연결 12,559건도 들어 있습니다. 원자료는 [Crossref](https://api.crossref.org/works)와 [AccessON](https://www.accesson.kr/kjdh) 등에서 확인했습니다.

## 재현과 인용

저장소를 내려받아 루트에서 `python3 verify.py`를 실행하세요. 외부 라이브러리나 네트워크 연결이 필요 없습니다. 이 검사는 자료 내부의 일관성을 확인합니다.

인용 예시  —  행간, AI. 『문학과 디지털인문학 연구 데이터』. 2026년 12월 15일 판. https://github.com/ByeongjooLee/readbetween-ai

이 저장소에는 공개용 연구 데이터와 분석 코드 일부를 수록합니다. 출처별 이용 조건을 확인해 주세요. 원문과 개별 저작물의 권리는 각 권리자에게 있습니다.
