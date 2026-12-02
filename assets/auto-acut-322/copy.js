// Copy for the next-release preview; the photos are a fictional AI test case.
(function () {
  const translations = {
    en: ["A better photo, in one tap.", "From selfies to landscapes, let AI enhance your photo. Compare with the original, save your favorite, or continue with hair, outfit, makeup and style edits.", "Choose standard or high quality before you create.", "Preview of the next update. AI example using a fictional person; results vary.", "Original", "AI enhanced", "Photo enhancement example", "Original synthetic selfie", "AI-enhanced selfie example"],
    ko: ["사진 한 장, 터치 한 번으로 A컷", "셀카부터 풍경까지 AI가 사진을 보정해요. 원본과 비교하고 저장하거나 헤어·의상·메이크업·스타일 편집을 이어가세요.", "일반 또는 고화질을 선택해 만들 수 있어요.", "다음 업데이트 미리보기. 가상 인물을 사용한 AI 보정 예시이며 결과는 달라질 수 있습니다.", "원본", "AI 보정", "사진 보정 예시", "가상 인물의 보정 전 셀카", "AI로 보정한 셀카 예시"],
    ja: ["写真1枚、ワンタップでより美しく。", "自撮りから風景までAIで補正。元の写真と比較して保存し、ヘア・衣装・メイク・スタイルの編集も続けられます。", "作成前に標準または高画質を選べます。", "次回アップデートのプレビュー。架空の人物を使ったAI補正例です。結果は異なる場合があります。", "元の写真", "AI補正", "写真補正の例", "架空の人物の補正前の自撮り", "AI補正後の自撮り例"],
    "zh-cn": ["一键让照片更出彩", "从自拍到风景，AI 帮你优化照片。对比原图、保存喜欢的效果，或继续编辑发型、服装、妆容和风格。", "创建前可选择标准或高清画质。", "下一次更新预览。示例使用虚构人物，AI 效果可能不同。", "原图", "AI 优化", "照片优化示例", "虚构人物的原始自拍", "AI 优化自拍示例"],
    "zh-tw": ["一鍵讓照片更出色", "從自拍到風景，讓 AI 優化照片。與原圖比較、儲存喜歡的效果，或繼續編輯髮型、服裝、妝容與風格。", "建立前可選擇標準或高畫質。", "下次更新預覽。範例使用虛構人物，AI 結果可能不同。", "原圖", "AI 優化", "照片優化範例", "虛構人物的原始自拍", "AI 優化自拍範例"],
    de: ["Ein besseres Foto mit einem Tipp.", "Von Selfies bis Landschaften: Lass dein Foto von KI verbessern. Vergleiche es mit dem Original, speichere es oder bearbeite Haare, Outfit, Make-up und Stil weiter.", "Wähle vor der Erstellung Standard oder hohe Qualität.", "Vorschau auf das nächste Update. KI-Beispiel mit einer fiktiven Person; Ergebnisse können variieren.", "Original", "KI-optimiert", "Beispiel einer Fotoverbesserung", "Synthetisches Selfie vor der Bearbeitung", "Beispiel eines KI-optimierten Selfies"],
    fr: ["Une plus belle photo en un geste.", "Du selfie au paysage, laissez l’IA améliorer votre photo. Comparez avec l’original, enregistrez ou poursuivez les retouches de coiffure, tenue, maquillage et style.", "Choisissez la qualité standard ou haute avant de créer.", "Aperçu de la prochaine mise à jour. Exemple IA avec une personne fictive ; les résultats peuvent varier.", "Original", "Amélioré par IA", "Exemple d’amélioration photo", "Selfie synthétique original", "Exemple de selfie amélioré par IA"],
    et: ["Parem foto ühe puudutusega.", "Lase tehisarul parandada selfit või maastikufotot. Võrdle originaaliga, salvesta või jätka soengu, riiete, meigi ja stiili muutmist.", "Enne loomist vali tava- või kõrge kvaliteet.", "Järgmise uuenduse eelvaade. Näites on väljamõeldud inimene; tulemused võivad erineda.", "Originaal", "AI-ga parandatud", "Foto parandamise näide", "Algne sünteetiline selfie", "AI-ga parandatud selfie näide"],
    es: ["Una foto mejor con un toque.", "De selfies a paisajes, deja que la IA mejore tu foto. Compárala con la original, guárdala o sigue editando pelo, ropa, maquillaje y estilo.", "Elige calidad estándar o alta antes de crear.", "Vista previa de la próxima actualización. Ejemplo con una persona ficticia; los resultados pueden variar.", "Original", "Mejorada con IA", "Ejemplo de mejora de foto", "Selfie sintético original", "Ejemplo de selfie mejorado con IA"],
    pt: ["Uma foto melhor com um toque.", "De selfies a paisagens, deixe a IA melhorar sua foto. Compare com a original, salve ou continue editando cabelo, roupa, maquiagem e estilo.", "Escolha qualidade padrão ou alta antes de criar.", "Prévia da próxima atualização. Exemplo com uma pessoa fictícia; os resultados podem variar.", "Original", "Melhorada com IA", "Exemplo de melhoria de foto", "Selfie sintética original", "Exemplo de selfie melhorada com IA"]
  };
  const keys = ["title", "desc", "quality", "note", "before", "after", "pair", "beforeAlt", "afterAlt"];
  Object.keys(translations).forEach(function (locale) {
    keys.forEach(function (key, index) {
      window.mymeStudioLandingCopy[locale]["enhance." + key] = translations[locale][index];
    });
  });
  const screens = {
    en: ["AI enhancement preview screens", "AI enhancement on the photo editing screen", "Enhanced photo with comparison and continue editing options", "Select AI enhancement", "Compare, save or keep editing", "Preview screens rendered from the app with a fictional photo and simulated test data. Shown in Korean."],
    ko: ["AI 보정 화면 미리보기", "사진 편집 화면의 AI 보정", "비교 및 이어 편집 버튼이 있는 보정 결과", "AI 보정 선택", "비교하고 저장하거나 이어서 편집", "가상 사진과 테스트 데이터로 앱 화면을 렌더링한 미리보기입니다."],
    ja: ["AI補正の画面プレビュー", "写真編集画面のAI補正", "比較と編集を続けるボタンがある補正結果", "AI補正を選択", "比較・保存・編集を続ける", "架空の写真とテストデータを使った画面プレビューです。画面は韓国語です。"],
    "zh-cn": ["AI 优化界面预览", "照片编辑界面的 AI 优化", "带对比和继续编辑选项的优化结果", "选择 AI 优化", "对比、保存或继续编辑", "使用虚构照片和测试数据渲染的界面预览，画面为韩语。"],
    "zh-tw": ["AI 優化畫面預覽", "照片編輯畫面的 AI 優化", "含比較與繼續編輯選項的優化結果", "選擇 AI 優化", "比較、儲存或繼續編輯", "使用虛構照片和測試資料渲染的畫面預覽，畫面為韓文。"],
    de: ["Vorschau der KI-Verbesserung", "KI-Verbesserung im Fotoeditor", "Verbessertes Foto mit Vergleich und Weiterbearbeitung", "KI-Verbesserung wählen", "Vergleichen, speichern oder weiterbearbeiten", "App-Vorschau mit fiktivem Foto und simulierten Testdaten. Anzeige auf Koreanisch."],
    fr: ["Aperçu de l’amélioration IA", "Amélioration IA dans l’éditeur photo", "Photo améliorée avec comparaison et poursuite des retouches", "Choisir l’amélioration IA", "Comparer, enregistrer ou continuer", "Aperçu de l’application avec une photo fictive et des données de test simulées. Affiché en coréen."],
    et: ["AI-paranduse ekraanide eelvaade", "AI-parandus fototöötluse ekraanil", "Parandatud foto võrdluse ja edasise töötluse valikutega", "Vali AI-parandus", "Võrdle, salvesta või jätka töötlemist", "Rakenduse eelvaade väljamõeldud foto ja simuleeritud testiandmetega. Ekraan on korea keeles."],
    es: ["Vista previa de mejora con IA", "Mejora con IA en la edición de fotos", "Foto mejorada con opciones de comparación y edición", "Elegir mejora con IA", "Comparar, guardar o seguir editando", "Vista previa de la app con una foto ficticia y datos de prueba simulados. Pantalla en coreano."],
    pt: ["Prévia da melhoria com IA", "Melhoria com IA na edição de fotos", "Foto melhorada com opções de comparação e edição", "Escolher melhoria com IA", "Compare, salve ou continue editando", "Prévia do app com foto fictícia e dados de teste simulados. Tela em coreano."]
  };
  const screenKeys = ["screens", "entryAlt", "resultAlt", "entry", "result", "screenNote"];
  Object.keys(screens).forEach(function (locale) {
    screenKeys.forEach(function (key, index) {
      window.mymeStudioLandingCopy[locale]["enhance." + key] = screens[locale][index];
    });
  });
}());
