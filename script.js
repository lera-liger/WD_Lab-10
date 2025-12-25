$(document).ready(function () {

  $("#btn").click(function () {

    $("#title").text("Список дел (jQuery)");

    $("#todo li:even").css("background-color", "#eee");
    $("#todo li:odd").css("background-color", "#fff");

    $("#todo").append("<li>Изучить jQuery</li>");

  });

});
