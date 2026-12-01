(function () {
  "use strict";
  var app = angular.module("insuranceApp", []);

  app.controller("quoteFormController", function ($scope) {
    $scope.age = null;
    $scope.coverage = "";
    $scope.loading = false;

    $scope.compareQuotes = function () {
      var age = Number($scope.age);
      var coverage = Number($scope.coverage);

      if (!Number.isInteger(age) || age < 18 || age > 100 || !coverage) {
        $("#formError").text("Please enter a valid age (18–100) and select a coverage amount.");
        return;
      }

      $("#formError").text("");
      $scope.loading = true;
      // Pass only validated values to the separate results page.
      window.location.href = "results.html?age=" + encodeURIComponent(age) +
        "&coverage=" + encodeURIComponent(coverage);
    };
  });
})();
