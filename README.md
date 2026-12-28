# toeic-voca

토익 영단어 1,500개(하루 50개, 30일) 플래시카드. 홈 화면에 추가하면 인터넷 없이도 쓸 수 있습니다.

- `words.js`: 단어 목록 (한 줄에 단어 하나)
- `index.html`: 앱 화면
- `docs/`: GitHub Pages로 올라가는 오프라인 버전. 직접 고치지 말고 `python3 build-offline.py`로 다시 만드세요.
- `docs/audio/`: 발음 녹음 파일(Kokoro TTS, Apache-2.0). Day마다 단어 `wNN.bin`, 예문 `eNN.bin`. 형식은 [헤더 길이 uint32 LE][JSON `{글자:[시작,길이]}`][MP3들]. 글자가 정확히 같을 때만 쓰고, 녹음이 없으면 기기 음성으로 읽습니다.
