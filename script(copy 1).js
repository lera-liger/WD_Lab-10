$(document).ready(function () {

  $("#name").blur(function () {
    if ($(this).val().trim() === "") {
      $(this).addClass("error");
    } else {
      $(this).removeClass("error");
    }
  });

  $("#userForm").submit(function (event) {
    event.preventDefault();

    const name = $("#name").val();
    $("#result").text("Привет, " + name + "!");
  });

});
