$(function() {
  $(".nav-button").on("click", function() {
      $("body").toggleClass("menu-open"); //開閉のたびにクラスを追加削除
    });
    $(".menu a").on("click", function() {
      $("body").toggleClass("menu-open");
    });
});
