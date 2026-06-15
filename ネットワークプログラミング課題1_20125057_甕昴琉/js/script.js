console.log("JavaScript読み込み成功");
document.querySelectorAll('.image-grid a').forEach(link => {
    link.addEventListener('click', function(event) {
        const ok = confirm("このページに移動しますか？");
        if (!ok) {
            event.preventDefault(); // キャンセルしたら遷移を止める
        }
    });
});
