// 言語別のページは JavaScript が無効でも表示・切り替えできます。
// 以前の URL にアクセスした場合のため、選択した言語を保存します。
try {
    const language = document.documentElement.lang;
    if (language === "ja" || language === "en") {
        localStorage.setItem("site-language", language);
    }
} catch (error) {
    // ブラウザの設定で保存できない場合も、ページの表示には影響しません。
}
