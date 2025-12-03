Feature: Weather Page

  Scenario: Load weather page with map and panel
    Given I open the weather page
    Then I should see the map
    And I should see the weather panel

  Scenario: Navigate to Favorites
    Given I open the home page
    When I open the menu
    And I click Favorites
    Then I should be on the favorites page
