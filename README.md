# PDF Viewer for Windows

Fast native PDF viewer for Windows built with Rust, PDFium, egui, and Direct3D 11.

- **Live interactive site (English):** https://dkstjrgus.github.io/pdf-viewer-releases/?lang=en
- **한국어 소개 페이지 (Korean):** https://dkstjrgus.github.io/pdf-viewer-releases/?lang=ko
- **Latest Windows installer:** [Download latest release](https://github.com/dkstjrgus/pdf-viewer-releases/releases/latest)

![PDF Viewer compact reader](docs/screenshots/hero-en.png)

---

## English

### Speed and native architecture

- **~115 ms cold startup** (6x faster than earlier DX12/wgpu builds) using native Direct3D 11 and DirectComposition initialized in parallel with window creation and PDFium pre-rendering.
- **Integrated GPU preference** (`DXGI_GPU_PREFERENCE_MINIMUM_POWER`) avoids waking sleeping discrete GPUs on hybrid laptops and prevents false game-overlay triggers.
- **51% less RAM and 38% smaller binary** (11.6 MB executable, 8.1 MB per-user installer, static C runtime with no VC++ Redistributable required).
- **Smooth scrolling on heavy scans** via 1 to 4 parallel PDFium worker processes (`0.2 ms` median UI frame time, `6.1 ms` mean frame interval at 25 screens/s, `100%` sharp visible pages at 5 screens/s, and `512 px` sharp tiles past 4096 px zoom).

### Split view

![PDF Viewer 1+2 split view](docs/screenshots/split-1p2-en.png)

- Six layouts: single view, 2 panes (side by side or top and bottom), 3 panes (columns or 1 + 2), and 4 panes (2 x 2).
- Drag dividers to resize panes; each pane keeps its own zoom, scroll position, and page selector (you can also open the same PDF in two panes at different pages).
- Chrome-style tab dragging to reorder tabs or pull a tab downward onto any split pane.

### Batch printing and portable presets

![PDF Viewer batch print queue](docs/screenshots/batch-en.png)

- Open the **Batch print queue** (`Ctrl+Shift+P`) to print many PDFs or entire folders without opening them as tabs.
- Every queued PDF prints as its own Windows spooler job inside an isolated `--print-job` helper, so stapling copiers staple each file separately.
- Edit paper size, orientation, duplex, booklet, staple, hole punch, and color inline via Windows PrintTicket, or click **Driver settings...** for vendor options.
- Customize copies, page ranges, or finishing per file or across multi-selected rows, and duplicate a row to print the same PDF twice with different rules.
- Save printer-agnostic presets and press `Ctrl+P` then `Ctrl+1..9` to print immediately; unsupported options on the active printer are flagged before printing.

### Everyday features

- **Instant page editing (`Arrange` / `F4`):** rotate, delete, drag thumbnails to reorder, combine, extract, and drop PDFs from Explorer between thumbnails with undo/redo and atomic saving.
- **Real PDF markup:** highlight, pen, marker, 45-degree lines and arrows, shapes, Korean text boxes (Malgun Gothic glyph outlines), clipboard picture paste (`Ctrl+V`), eraser, and editing of saved annotations.
- **Korean-friendly search (`Ctrl+F`):** ignores spaces and line breaks on both sides, paired with click-to-drop text selection and a Bookmarks sidebar.
- **Links, passwords, auto-reload, themes, and auto-updater:** Light, Dark, and System themes, English and Korean UI, and a built-in GitHub Releases updater with SHA-256 verification and Stable/Beta tracks.

![PDF Viewer dark theme and markup panel](docs/screenshots/markup-dark-en.png)

### Install

1. Download `PDFView-Setup-<version>.exe` from [Releases](https://github.com/dkstjrgus/pdf-viewer-releases/releases/latest) (SHA-256 checksums are in `SHA256SUMS.txt`).
2. Run the installer. It installs per-user under `%LOCALAPPDATA%\Programs\PDFView` with no administrator rights needed.
3. Because this is an unsigned indie build, Windows SmartScreen may appear; click **More info**, then **Run anyway**.

---

## 한국어

### 빠른 실행과 네이티브 아키텍처

- **약 115 ms 빠른 실행:** Direct3D 11과 DirectComposition, 창 생성, 첫 페이지 PDFium 사전 렌더링을 병렬로 실행해 기존 DX12/wgpu 빌드 대비 6배 빠르게 열립니다.
- **외장 GPU 웨이크업 방지:** 하이브리드 노트북에서 내장 GPU를 우선 선택해 절전 외장 GPU를 깨우지 않으며, DirectComposition 출력으로 게임 오버레이 오작동을 막습니다.
- **메모리 51% 절감, 실행 파일 38% 축소:** 실행 파일 11.6 MB, 설치 파일 8.1 MB이며 정적 C 런타임을 사용해 별도 VC++ 재배포 패키지가 필요 없습니다.
- **끊김 없는 고속 스크롤:** 최대 4개의 병렬 PDFium 워커 프로세스로 무거운 스캔본도 부드럽게 스크롤합니다 (UI 프레임 중앙값 0.2 ms, 초당 25화면 스크롤 시 평균 6.1 ms 간격, 4096 px 이상 확대 시 512 px 타일 렌더링).

### 다중 PDF 분할 보기

![PDF Viewer 한국어 3분할 화면](docs/screenshots/split-1p2-ko.png)

- 한 화면, 2분할(좌우/상하), 3분할(3열 / 1 + 2), 4분할(2 x 2)까지 6가지 레이아웃을 제공합니다.
- 구분선을 끌어 창 크기를 조절하며, 각 분할 창마다 독립된 배율과 스크롤을 유지합니다. 같은 PDF를 두 창에 열어 서로 다른 쪽을 비교할 수도 있습니다.
- 탭을 좌우로 끌어 순서를 바꾸거나 아래 분할 창으로 끌어다 놓아 바로 열 수 있습니다.

### 일괄 인쇄 대기열 및 프리셋

![PDF Viewer 한국어 일괄 인쇄 대기열](docs/screenshots/batch-ko.png)

- `Ctrl+Shift+P`로 **일괄 인쇄 대기열**을 열어 여러 PDF 파일이나 폴더 전체를 탭으로 열지 않고 한꺼번에 인쇄합니다.
- 대기열의 파일마다 독립된 Windows 인쇄 작업으로 전송되므로, 스테이플 복사기가 파일마다 따로 스테이플해 줍니다.
- Windows PrintTicket을 통해 용지, 방향, 양면, 소책자, 스테이플, 펀치, 흑백/컬러를 인쇄 창 안에서 바로 설정할 수 있습니다.
- 파일별·선택 행별 개별 설정과 항목 복제(예: 1~5쪽 스테이플, 6~10쪽 소책자)를 지원합니다.
- 프린터에 종속되지 않는 휴대용 프리셋을 저장해 `Ctrl+P` 후 `Ctrl+1~9`로 즉시 인쇄하며, 현재 프린터가 지원하지 않는 옵션은 인쇄 전에 명확히 경고합니다.

### 주요 기능

- **즉각적인 페이지 편집 (`페이지 편집` / `F4`):** 회전, 삭제, 썸네일 드래그 순서 변경, 합치기, 추출, 탐색기에서 썸네일 사이로 PDF 삽입, 실행 취소/다시 실행 및 원자적 저장.
- **표준 PDF 주석 도구:** 형광펜, 펜, 마커, 45도 직선/화살표, 도형, 맑은 고딕 외곽선 한글 글상자, 그림 붙여넣기(`Ctrl+V`), 지우개, 이미 저장된 주석 이동·크기 조절·삭제.
- **띄어쓰기 무시 한글 검색 (`Ctrl+F`):** 공백과 줄바꿈을 무시해 한글 문구를 정확히 찾으며, 클릭-드롭 텍스트 선택과 목차(책갈피) 패널을 제공합니다.
- **자동 업데이트 및 편의 기능:** 페이지·웹 링크 클릭, 암호화 PDF 열기·저장, 외부 파일 변경 시 자동 다시 불러오기, 밝게/어둡게/시스템 테마, 한국어/English 전환, SHA-256 검증 GitHub 릴리스 자동 업데이트(안정판/베타 채널).

### 설치 방법

1. [Releases](https://github.com/dkstjrgus/pdf-viewer-releases/releases/latest)에서 최신 `PDFView-Setup-<버전>.exe`를 내려받습니다 (`SHA256SUMS.txt`에서 체크섬 확인 가능).
2. 설치 파일을 실행하면 관리자 권한 없이 `%LOCALAPPDATA%\Programs\PDFView`에 설치됩니다.
3. 서명되지 않은 빌드라 Windows SmartScreen 창이 표시되면 **추가 정보**를 누른 뒤 **실행**을 선택하세요.
