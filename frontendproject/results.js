(function () {
  "use strict";
  var app = angular.module("resultsApp", []);

  app.controller("resultsController", function ($scope, $http) {
    var params = new URLSearchParams(window.location.search);
    $scope.age = Number(params.get("age"));
    $scope.coverage = Number(params.get("coverage"));
    $scope.quotes = [];
    $scope.loading = true;
    $scope.error = "";
    $scope.searchText = "";

    $scope.formatRupees = function (value) {
      var number = Number(value);
      return Number.isFinite(number) ? "Rs. " + number.toLocaleString("en-IN") : "—";
    };

    if (!Number.isInteger($scope.age) || $scope.age < 18 || $scope.age > 100 ||
        !Number.isFinite($scope.coverage) || $scope.coverage <= 0) {
      $scope.loading = false;
      $scope.error = "Invalid or missing quote details. Please return to the home page and try again.";
      return;
    }

    $http.get("quotes.php", {
      params: { age: $scope.age, coverage: $scope.coverage, _: Date.now() },
      cache: false
    }).then(function (response) {
      if (!Array.isArray(response.data) || response.data.length === 0) {
        throw new Error("No provider data was returned.");
      }
      var lowest = Math.min.apply(null, response.data.map(function (item) {
        return Number(item.premium);
      }));
      $scope.quotes = response.data.map(function (item) {
        item.best = Number(item.premium) === lowest;
        item.shortName = item.company.split(/\s+/).map(function (part) {
          return part.charAt(0);
        }).join("").substring(0, 2).toUpperCase();
        return item;
      });
      $scope.loading = false;
    }).catch(function () {
      $scope.loading = false;
      $scope.error = "Could not load quotes. Check that Apache is running and quotes.php and providers.json are in the project folder.";
    });
  });
})();
