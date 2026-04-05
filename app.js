$(document).ready(function () {

  function loadPage(page, title) {
    $("#content").fadeOut(200, function () {
      $("#content").load(page, function (response, status) {

        if (status === "error") {
          $("#content").html("<p>Halaman tidak ditemukan!</p>");
        }

        document.title = title + " | CV Ahmad";

        $("#content").fadeIn(200);
      });
    });
  }

  function setActive(button) {
    $("nav button").removeClass("active");
    $(button).addClass("active");
  }

  // Default load
  loadPage("home.html", "Home");

  $("#homeBtn").click(function () {
    loadPage("home.html", "Home");
    setActive(this);
  });

  $("#aboutBtn").click(function () {
    loadPage("about.html", "About");
    setActive(this);
  });

  $("#contactBtn").click(function () {
    loadPage("contact.html", "Contact");
    setActive(this);
  });
    $("#skillsBtn").click(function(){
  $("#content").load("skills.html");
  $("nav button").removeClass("active");
  $(this).addClass("active");
});

$("#eduBtn").click(function(){
  $("#content").load("education.html");
  $("nav button").removeClass("active");
  $(this).addClass("active");
});

$("#expBtn").click(function(){
  $("#content").load("experience.html");
  $("nav button").removeClass("active");
  $(this).addClass("active");
});

$("#portBtn").click(function(){
  $("#content").load("portfolio.html");
  $("nav button").removeClass("active");
  $(this).addClass("active");
});

$("#certBtn").click(function(){
  $("#content").load("certificate.html");
  $("nav button").removeClass("active");
  $(this).addClass("active");
});

$("#githubBtn").click(function(){
  $("#content").load("github.html", function(){
    loadGitHub(); // 🔥 panggil function setelah load
  });

  $("nav button").removeClass("active");
  $(this).addClass("active");
});

});
