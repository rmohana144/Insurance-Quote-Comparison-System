$(function () {
  $("#coverage").attr("title", "Select the coverage amount you want to compare.");
  $("#age").attr("title", "Enter your age between 18 and 100.");

  $("#quoteForm").on("submit", function () {
    var age = Number($("#age").val());
    var coverage = $("#coverage").val();

    if (!Number.isInteger(age) || age < 18 || age > 100 || !coverage) {
      $("#formError").text("Please enter a valid age (18–100) and select a coverage amount.");
      return false;
    }
    $("#formError").text("");
    return true;
  });
});
